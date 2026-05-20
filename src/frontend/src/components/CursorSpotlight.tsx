import { useEffect, useRef } from "react";

export default function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId: number;
    let targetX = -1000;
    let targetY = -1000;
    let currentX = -1000;
    let currentY = -1000;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove);

    // Smooth physics trailing slightly behind cursor for a premium fluid feel
    const animate = () => {
      if (targetX !== -1000) {
        // Snap to position on first move
        if (currentX === -1000) {
          currentX = targetX;
          currentY = targetY;
        } else {
          // Calculate momentum
          currentX += (targetX - currentX) * 0.15;
          currentY += (targetY - currentY) * 0.15;
        }
        
        if (spotlightRef.current) {
          // Large 800px radius aura using PowerZone accent color
          spotlightRef.current.style.background = `radial-gradient(800px circle at ${currentX}px ${currentY}px, rgba(255, 145, 0, 0.07), transparent 40%)`;
        }
      }
      frameId = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      className="pointer-events-none fixed inset-0 z-[100] transition-opacity duration-300"
      style={{
        opacity: 1,
        mixBlendMode: "screen", 
      }}
    />
  );
}
