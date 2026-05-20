import { useEffect, useRef } from "react";

export default function BatteryGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    let cols = 0;
    let rows = 0;
    
    let spacing = 70;


    
    interface Battery {
      x: number;
      y: number;
      chargeLevel: number;
      baseOffset: number; // For passive floating animation
      offsetX: number;
      offsetY: number;
    }
    
    let batteries: Battery[] = [];

    const initGrid = () => {
      spacing = window.innerWidth < 768 ? 90 : 70;
      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
      batteries = [];
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          batteries.push({
            x: i * spacing,
            y: j * spacing,
            chargeLevel: 0,
            baseOffset: Math.random() * Math.PI * 2,
            offsetX: 0,
            offsetY: 0,
          });
        }
      }
    };

    const resize = () => {
      // Size the canvas exactly to its parent container so coordinates map 1:1 perfectly
      const parent = canvas.parentElement;
      if (parent) {
        const rect = parent.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      width = canvas.width;
      height = canvas.height;
      initGrid();
    };
    
    resize();
    window.addEventListener("resize", resize);

    // Mouse Tracking
    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      // Precision coordinate mapping accounting for any CSS shrinking/scaling bounds
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;   
      const scaleY = canvas.height / rect.height; 
      
      mouseX = (e.clientX - rect.left) * scaleX;
      mouseY = (e.clientY - rect.top) * scaleY;
    };
    
    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      const batteryWidth = 14;
      const batteryHeight = 24;
      const nubWidth = 6;
      const nubHeight = 3;

      for (let i = 0; i < batteries.length; i++) {
        const b = batteries[i];

        let targetOffsetX = 0;
        let targetOffsetY = 0;

        // Interaction: Hover logic
        if (mouseX !== -1000) {
          const dx = mouseX - b.x;
          const dy = mouseY - b.y;
          const dist = Math.hypot(dx, dy);
          
          if (dist < 220) {
            const force = (220 - dist) / 220;
            
            // 1. Charging Effect: Battery fills up brilliantly
            const chargePower = Math.pow(force, 2);
            b.chargeLevel += chargePower * 0.25; 
            if (b.chargeLevel > 1) b.chargeLevel = 1;

            // 2. Physical Magnetic Push: Batteries physically fly away from cursor
            const pushPower = Math.pow(force, 3) * 35; // Push up to 35 pixels outwards
            targetOffsetX = -(dx / dist) * pushPower;
            targetOffsetY = -(dy / dist) * pushPower;
          }
        }

        // Spring physics to smoothly bounce the battery back to its base position
        b.offsetX += (targetOffsetX - b.offsetX) * 0.12;
        b.offsetY += (targetOffsetY - b.offsetY) * 0.12;

        // Natural charge decay (creates the glowing trails)
        b.chargeLevel *= 0.93; 

        // Gentle passive floating effect for idle batteries
        const floatY = Math.sin(time + b.baseOffset) * 3;

        ctx.save();
        
        // Translate the battery to its base + physical displacement
        ctx.translate(b.x + b.offsetX, b.y + floatY + b.offsetY);

        // Add a slight tilt/rotation physics based on the force of the displacement
        const rotationAngle = (b.offsetX / 35) * (Math.PI / 8); 
        ctx.rotate(rotationAngle);

        // Draw battery outline (Faint White/Gray)
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 + b.chargeLevel * 0.3})`;
        ctx.lineWidth = 1.5;
        
        ctx.beginPath();
        // Main Body
        ctx.rect(-batteryWidth / 2, -batteryHeight / 2, batteryWidth, batteryHeight);
        // Nub (Positive Terminal)
        ctx.rect(-nubWidth / 2, -batteryHeight / 2 - nubHeight, nubWidth, nubHeight);
        ctx.stroke();

        // Draw the brilliant orange charge and physical glow effect
        if (b.chargeLevel > 0.05) {
          const hue = 35; // Powerzone Orange
          const lightness = 40 + b.chargeLevel * 20; // Brighter when fully charged
          
          ctx.fillStyle = `hsla(${hue}, 100%, ${lightness}%, ${b.chargeLevel * 0.95})`;
          
          const maxChargeH = batteryHeight - 4;
          const chargeH = maxChargeH * b.chargeLevel;
          const bottomY = batteryHeight / 2 - 2;
          
          ctx.beginPath();
          ctx.rect(-batteryWidth / 2 + 2, bottomY - chargeH, batteryWidth - 4, chargeH);
          ctx.fill();
          
          // Outer Neon Glow Effect physically combined with screen context
          ctx.globalCompositeOperation = "lighter";
          ctx.shadowColor = `hsla(${hue}, 100%, 60%, ${b.chargeLevel})`;
          ctx.shadowBlur = 20 * b.chargeLevel;
          ctx.fill();
          ctx.globalCompositeOperation = "source-over"; // Reset compositing
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        style={{ opacity: 1 }}
      />
    </div>
  );
}
