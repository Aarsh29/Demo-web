import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-4 rounded-full glass premium-shadow group overflow-hidden"
          style={{
            border: "1px solid rgba(255,145,0,0.3)",
            background: "rgba(10,10,10,0.8)",
            boxShadow: "0 0 20px rgba(255,145,0,0.15)",
          }}
          aria-label="Back to top"
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: "linear-gradient(45deg, var(--accent-power), var(--accent-electric))",
              mixBlendMode: "overlay",
            }}
          />
          <ArrowUp
            size={24}
            className="transition-transform duration-300 group-hover:-translate-y-1"
            style={{ color: "var(--text-main)" }}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
