import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { BatteryCharging } from "lucide-react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Artificial cinematic loading sequence (sped up for UX)
    const duration = 600;
    const interval = 20;
    let current = 0;

    const timer = setInterval(() => {
      current += (interval / duration) * 100;
      if (current >= 100) {
        setProgress(100);
        clearInterval(timer);
        setTimeout(onComplete, 150); // Wait a bit at 100% before firing complete
      } else {
        // Easing effect for the progress
        const eased = current + (Math.random() * 5); 
        setProgress(Math.min(eased, 99));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Background radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: "radial-gradient(circle at center, rgba(255,145,0,0.2) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center w-full max-w-xs px-6">
        <motion.div
          animate={{ 
            opacity: [0.5, 1, 0.5],
            scale: [0.95, 1.05, 0.95]
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8"
        >
          <BatteryCharging size={48} style={{ color: "var(--accent-power)" }} />
        </motion.div>
        
        <div className="font-display text-2xl tracking-widest uppercase mb-6 flex gap-2">
          <span style={{ color: "var(--text-main)" }}>Zentek</span>
          <span style={{ color: "var(--accent-power)", fontWeight: 600 }}>Energy</span>
        </div>

        {/* Progress Bar Container */}
        <div 
          className="w-full h-1 rounded-full overflow-hidden relative"
          style={{ background: "rgba(255,255,255,0.1)" }}
        >
          {/* Progress Bar Fill */}
          <motion.div 
            className="absolute top-0 left-0 h-full rounded-full"
            style={{ 
              background: "linear-gradient(90deg, var(--accent-power), var(--accent-electric))",
              boxShadow: "0 0 10px rgba(255,145,0,0.5)"
            }}
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.1 }}
          />
        </div>
        
        <div 
          className="mt-4 text-[10px] tracking-[0.3em] font-bold uppercase"
          style={{ color: "var(--text-muted)", fontFamily: "'Syne', sans-serif" }}
        >
          Initializing Power Grid {Math.floor(progress)}%
        </div>
      </div>
    </motion.div>
  );
}
