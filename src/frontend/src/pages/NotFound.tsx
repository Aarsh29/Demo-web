import { Link } from "@tanstack/react-router";
import { BatteryWarning } from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      <Helmet>
        <title>Page Not Found | Zentek Enterprises</title>
      </Helmet>
      
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(ellipse at center, rgba(255,145,0,0.2) 0%, transparent 60%)",
        }}
      />
      
      <div className="relative z-10 flex flex-col items-center">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center mb-8"
          style={{
            background: "rgba(255,145,0,0.1)",
            border: "1px solid rgba(255,145,0,0.2)",
          }}
        >
          <BatteryWarning size={48} style={{ color: "var(--accent-power)" }} />
        </div>
        
        <h1
          className="font-display mb-4"
          style={{
            fontSize: "clamp(4rem, 10vw, 8rem)",
            fontWeight: 300,
            color: "var(--text-main)",
            lineHeight: 1,
          }}
        >
          404
        </h1>
        
        <h2
          className="text-xl mb-6 font-semibold tracking-widest uppercase"
          style={{
            color: "var(--accent-power)",
            fontFamily: "'Syne', sans-serif",
          }}
        >
          Low Battery / Page Not Found
        </h2>
        
        <p
          className="max-w-md mx-auto mb-10"
          style={{
            color: "var(--text-muted)",
            fontFamily: "'Syne', sans-serif",
            lineHeight: 1.7,
          }}
        >
          The page you are looking for has run out of charge or doesn't exist. Let's get you back to the main grid.
        </p>
        
        <Link
          to="/"
          className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold tracking-[0.15em] uppercase text-sm transition-all hover:scale-105"
          style={{
            background: "var(--text-main)",
            color: "#000",
            fontFamily: "'Syne', sans-serif",
            boxShadow: "0 0 40px rgba(255,255,255,0.1)",
          }}
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
