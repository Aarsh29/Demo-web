import { useEffect, useRef } from "react";

export default function CursorEnergyWeb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      width = canvas.width;
      height = canvas.height;
    };
    
    window.addEventListener("resize", resize);
    resize();

    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }

    // High density nodes across the screen - adjusted dynamically for performance
    const isMobile = window.innerWidth < 768;
    const numNodes = isMobile ? 40 : 80;

    const nodes: Node[] = [];

    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
      });
    }

    let mouseX = -1000;
    let mouseY = -1000;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    
    const onMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    let frameId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      for (let i = 0; i < numNodes; i++) {
        const n = nodes[i];
        
        // Ambient drifting
        n.x += n.vx;
        n.y += n.vy;
        
        // Wrap around screen edges smoothly
        if (n.x < -50) n.x = width + 50;
        if (n.x > width + 50) n.x = -50;
        if (n.y < -50) n.y = height + 50;
        if (n.y > height + 50) n.y = -50;

        // Draw ambient node particle
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
        ctx.fill();

        // Connect ambient nodes together to form a very subtle structural net
        for (let j = i + 1; j < numNodes; j++) {
           const n2 = nodes[j];
           const dx = n.x - n2.x;
           const dy = n.y - n2.y;
           const dist = Math.hypot(dx, dy);
           
           if (dist < 80) {
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(n2.x, n2.y);
              ctx.strokeStyle = `rgba(255, 255, 255, ${0.04 * (1 - dist/80)})`;
              ctx.stroke();
           }
        }

        // Extremely interactive connection to Cursor
        if (mouseX !== -1000) {
          const mdx = n.x - mouseX;
          const mdy = n.y - mouseY;
          const mDist = Math.hypot(mdx, mdy);

          if (mDist < 250) {
            // Magnetic drift: gently pull nodes toward cursor
            if (mDist < 120) {
               n.x -= (mdx / mDist) * 0.5;
               n.y -= (mdy / mDist) * 0.5;
            } else {
               // Push away slightly at the edges to create a fluid wave
               n.x += (mdx / mDist) * 0.2;
               n.y += (mdy / mDist) * 0.2;
            }

            // Draw brilliant PowerZone orange energy beams
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouseX, mouseY);
            
            // Beam intensity correlates directly with proximity
            const intensity = Math.pow(1 - mDist / 250, 1.5);
            ctx.strokeStyle = `rgba(255, 145, 0, ${intensity * 0.35})`;
            ctx.lineWidth = 1;

            ctx.stroke();
          }
        }
      }

      frameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div 
       className="fixed inset-0 pointer-events-none overflow-hidden" 
       style={{ zIndex: 40 }} 
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
