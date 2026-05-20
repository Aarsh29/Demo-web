import { useEffect, useRef } from "react";

export default function HeroDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    resize();

    // Exact Antigravity Mathematical Structure
    const particles: Array<{
      baseAngle: number;
      radius: number;
      size: number;
      offsetX: number;
      offsetY: number;
    }> = [];

    const isMobile = window.innerWidth < 768;
    const numParticles = isMobile ? 800 : 1500; // Reduced from 2500 for better performance

    const goldenAngle = 137.508 * (Math.PI / 180);

    for (let i = 0; i < numParticles; i++) {
      // Offset by 400 to keep a perfectly hollow donut center for the title
      const n = i + 400;

      // Radius expands gracefully (c = 13 for tight packing)
      const r = 13 * Math.sqrt(n);
      const theta = n * goldenAngle;

      const size = Math.random() * 1.5 + 1; // 1 to 2.5px width

      particles.push({
        baseAngle: theta,
        radius: r,
        size,
        offsetX: 0,
        offsetY: 0,
      });
    }

    let globalRotation = 0;

    // Interactive cursor tracking
    let targetX = -1000;
    let targetY = -1000;
    let smoothedMouseX = window.innerWidth / 2;
    let smoothedMouseY = window.innerHeight / 2;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    // Move particles offscreen initially or when mouse leaves
    const handleMouseLeave = () => {
      targetX = -1000;
      targetY = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const render = () => {
      // Extremely slow majestic global rotation
      globalRotation -= 0.001;

      // Smooth the global parallax mouse
      smoothedMouseX += (targetX === -1000 ? window.innerWidth / 2 - smoothedMouseX : targetX - smoothedMouseX) * 0.05;
      smoothedMouseY += (targetY === -1000 ? window.innerHeight / 2 - smoothedMouseY : targetY - smoothedMouseY) * 0.05;

      // Clean wipe per frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      for (let i = 0; i < numParticles; i++) {
        const p = particles[i];

        const currentAngle = p.baseAngle + globalRotation;

        // Deep 3D parallax: outer particles shift aggressively, creating a spherical illusion
        const depth = p.radius / 1500;
        const parallaxX = (smoothedMouseX - cx) * depth * 0.5;
        const parallaxY = (smoothedMouseY - cy) * depth * 0.5;

        // Base coordinates before interaction
        const baseX = cx + Math.cos(currentAngle) * p.radius - parallaxX;
        const baseY = cy + Math.sin(currentAngle) * p.radius - parallaxY;

        // Dynamic Cursor Repulsion Physics
        if (targetX !== -1000) {
          const dx = baseX - targetX;
          const dy = baseY - targetY;
          const dist = Math.hypot(dx, dy);

          const repulseRadius = 180;
          if (dist < repulseRadius) {
            const force = (repulseRadius - dist) / repulseRadius;
            // Push outwards from mouse
            p.offsetX += (dx / dist) * force * 1.5;
            p.offsetY += (dy / dist) * force * 1.5;
          }
        }

        // Spring physics: constantly pull offsets back to zero seamlessly
        p.offsetX *= 0.92;
        p.offsetY *= 0.92;

        const x = baseX + p.offsetX;
        const y = baseY + p.offsetY;

        // Base tangent direction
        let dirX = Math.cos(currentAngle + Math.PI / 2);
        let dirY = Math.sin(currentAngle + Math.PI / 2);

        // Magnetic Field Line Interactive Effect
        if (targetX !== -1000) {
          const dxM = targetX - x;
          const dyM = targetY - y;
          const distM = Math.hypot(dxM, dyM);
          
          const magneticRadius = 300;
          if (distM < magneticRadius) {
            // Stronger force closer to the mouse
            const force = Math.pow((magneticRadius - distM) / magneticRadius, 2);
            
            // The normalized vector pointing from the line to the mouse
            const toMouseX = dxM / distM;
            const toMouseY = dyM / distM;
            
            // Blend the tangent direction with the mouse direction
            // so the lines magnetically rotate to point at the cursor!
            dirX = dirX * (1 - force * 0.85) + toMouseX * force * 0.85;
            dirY = dirY * (1 - force * 0.85) + toMouseY * force * 0.85;
            
            // Normalize the resulting mixed direction
            const mag = Math.hypot(dirX, dirY);
            dirX /= mag;
            dirY /= mag;
          }
        }
        
        // Dash length
        const streakLength = p.size * 5;
        
        const startX = x - dirX * streakLength;
        const startY = y - dirY * streakLength;
        const endX = x + dirX * streakLength;
        const endY = y + dirY * streakLength;

        // Map ratio to smoothly transition between PowerZone Orange and Mild White
        let screenAngle = Math.atan2(y - cy, x - cx);
        if (screenAngle < 0) screenAngle += Math.PI * 2;

        // Sine wave oscillating from 0 to 1
        let mix = (Math.sin(screenAngle) + 1) / 2;
        mix = Math.pow(mix, 0.6);

        const saturation = 25 + mix * 75;
        const lightness = 85 - mix * 30;

        // Soft fade out so it doesn't clip hard at the screen edges
        const opacity = Math.max(0.1, 1 - (p.radius / 1200));

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);

        ctx.strokeStyle = `hsla(35, ${saturation}%, ${lightness}%, ${opacity})`;
        ctx.lineWidth = p.size;
        ctx.lineCap = "round";
        ctx.stroke();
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
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 1 }}
    />
  );
}
