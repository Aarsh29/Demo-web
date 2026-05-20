import { ExternalLink } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import BatteryGrid from "../components/BatteryGrid";
import AIBatterySuggestor from "../components/AIBatterySuggestor";

export const PRODUCTS = [
  {
    id: 1,
    name: "PZ-TZ4L / PZ-TZ5L",
    category: "Two-Wheeler",
    voltage: "12V",
    capacity: "4Ah - 5Ah",
    warranty: "48 months",
    description: "Compact VRLA zero-maintenance batteries for effortless starts in any motorcycle or scooter.",
  },
  {
    id: 2,
    name: "PZ-35AH",
    category: "Three-Wheeler",
    voltage: "12V",
    capacity: "35Ah",
    warranty: "36 months",
    description: "Designed for commercial passenger auto-rickshaws, offering ruggedness and long life.",
  },
  {
    id: 3,
    name: "PZ38B20L / PZ40B20L",
    category: "Passenger Vehicles",
    voltage: "12V",
    capacity: "35Ah - 40Ah",
    warranty: "60 months",
    description: "Reliable power designed for modern hatchbacks and compact sedans.",
  },
  {
    id: 4,
    name: "PZ-DIN44 / PZ-DIN50",
    category: "Passenger Vehicles",
    voltage: "12V",
    capacity: "44Ah - 50Ah",
    warranty: "60 months",
    description: "High cranking power designed for standard passenger vehicles and sedans.",
  },
  {
    id: 5,
    name: "PZ-DIN55 / PZ-DIN60",
    category: "Passenger Vehicles",
    voltage: "12V",
    capacity: "55Ah - 60Ah",
    warranty: "60 months",
    description: "Maintenance-free with absolute reliability for premium sedans and mid-size SUVs.",
  },
  {
    id: 6,
    name: "PZ-DIN65 / PZ-DIN74",
    category: "Passenger Vehicles",
    voltage: "12V",
    capacity: "65Ah - 74Ah",
    warranty: "60 months",
    description: "Maximum power for luxury cars and heavy electrical loads in modern SUVs.",
  },
  {
    id: 7,
    name: "PZ-105D31L / DIN80",
    category: "Passenger Vehicles",
    voltage: "12V",
    capacity: "80Ah - 90Ah",
    warranty: "60 months",
    description: "Ultimate performance battery for high-end SUVs and luxury vehicles.",
  },
  {
    id: 8,
    name: "PZ-88AH / PZ-100AH",
    category: "Farm Vehicles",
    voltage: "12V",
    capacity: "88Ah - 100Ah",
    warranty: "24 months",
    description: "Built to withstand rough agricultural terrain and provide consistent power for tractors.",
  },
  {
    id: 9,
    name: "PZ-100AH",
    category: "Commercial Vehicles",
    voltage: "12V",
    capacity: "100Ah",
    warranty: "36 months",
    description: "Heavy-duty power designed specifically for light commercial vehicles.",
  },
  {
    id: 10,
    name: "PZ-130AH / PZ-150AH",
    category: "Commercial Vehicles",
    voltage: "12V",
    capacity: "130Ah - 150Ah",
    warranty: "36 months",
    description: "Extreme endurance power for long-haul trucks, buses, and fleet vehicles.",
  },
  {
    id: 11,
    name: "PZ-DIN55 / DIN60 (Genset)",
    category: "Genset",
    voltage: "12V",
    capacity: "55Ah - 60Ah",
    warranty: "24 months",
    description: "Dependable starting batteries ensuring your generators fire up instantly.",
  },
  {
    id: 12,
    name: "PowerZone E-Rickshaw TUBULAR",
    category: "E-Rickshaw",
    voltage: "12V",
    capacity: "100Ah",
    warranty: "12 months",
    description: "Deep cycle tubular batteries optimized for electric rickshaws for maximum mileage.",
  },
  {
    id: 13,
    name: "PowerZone Home UPS",
    category: "Inverters",
    voltage: "Pure Sine",
    capacity: "700VA - 1500VA",
    warranty: "24 months",
    description: "Advanced Pure Sine Wave home UPS systems for safe and seamless power backup.",
  },
  {
    id: 14,
    name: "PowerZone Tubular Backup",
    category: "Inverter Batteries",
    voltage: "12V",
    capacity: "100Ah - 200Ah",
    warranty: "48 months",
    description: "Long-lasting tubular batteries for extended home and office power outages.",
  },
];

export const CATEGORIES = [
  "All",
  "Two-Wheeler",
  "Three-Wheeler",
  "Passenger Vehicles",
  "Farm Vehicles",
  "Commercial Vehicles",
  "E-Rickshaw",
  "Genset",
  "Inverters",
  "Inverter Batteries",
];

export const CAT_BG: Record<string, string> = {
  "Two-Wheeler": "rgba(255,145,0,0.1)",
  "Three-Wheeler": "rgba(255,145,0,0.1)",
  "Passenger Vehicles": "rgba(0,229,255,0.1)",
  "Farm Vehicles": "rgba(100,200,100,0.1)",
  "Commercial Vehicles": "rgba(160,120,255,0.1)",
  "E-Rickshaw": "rgba(0,255,145,0.1)",
  Genset: "rgba(255,100,100,0.1)",
  Inverters: "rgba(0,229,255,0.1)",
  "Inverter Batteries": "rgba(255,145,0,0.1)",
};
export const CAT_TEXT: Record<string, string> = {
  "Two-Wheeler": "var(--accent-power)",
  "Three-Wheeler": "var(--accent-power)",
  "Passenger Vehicles": "var(--accent-electric)",
  "Farm Vehicles": "#80e080",
  "Commercial Vehicles": "#c0a0ff",
  "E-Rickshaw": "#00ff91",
  Genset: "#ff6464",
  Inverters: "var(--accent-electric)",
  "Inverter Batteries": "var(--accent-power)",
};

export function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(8px)`;
  };
  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform =
        "perspective(1000px) rotateY(0) rotateX(0) translateZ(0)";
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transition: "transform 0.2s ease-out",
        transformStyle: "preserve-3d",
        height: "100%",
      }}
    >
      {children}
    </div>
  );
}

export default function Products() {
  const [active, setActive] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = PRODUCTS.filter((p) => {
    const matchesCategory = active === "All" || p.category === active;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.capacity.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div
      style={{
        background: "var(--bg-primary)",
        minHeight: "100vh",
        paddingTop: "100px",
      }}
    >
      <Helmet>
        <title>Premium Battery Catalog | PowerZone Batteries by Zentek</title>
        <meta name="description" content="Browse our complete catalog of PowerZone batteries for two-wheelers, four-wheelers, commercial vehicles, and inverters. Find the perfect fit." />
      </Helmet>
      <section
        className="py-32 px-6 text-center relative overflow-hidden"
        style={{ background: "var(--bg-secondary)" }}
      >
        <BatteryGrid />
        <div
          className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse at center top, rgba(255,145,0,0.4) 0%, transparent 60%)",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <span
            className="px-5 py-2 rounded-full text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold"
            style={{
              color: "var(--accent-power)",
              background: "rgba(255,145,0,0.1)",
              border: "1px solid rgba(255,145,0,0.3)",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            Product Catalog
          </span>
          <h1
            className="font-display mt-8"
            style={{
              fontSize: "clamp(3rem,6vw,5.5rem)",
              fontWeight: 400,
              color: "var(--text-main)",
              letterSpacing: "-0.02em",
            }}
          >
            The PowerZone Lineup
          </h1>
          <p
            className="mt-8 max-w-2xl mx-auto"
            style={{
              color: "var(--text-muted)",
              fontFamily: "'Syne', sans-serif",
              lineHeight: 1.7,
              fontSize: "1.05rem",
            }}
          >
            The complete official range of genuine PowerZone products, built to
            drive performance for every vehicle and power requirement.
          </p>
          
          <div className="mt-16 max-w-4xl mx-auto text-left">
            <AIBatterySuggestor />
          </div>
        </motion.div>
      </section>


      <div
        className="sticky top-16 z-30 px-6 py-4 flex flex-col md:flex-row gap-4 items-center justify-between"
        style={{
          background: "rgba(5,5,5,0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="w-full md:w-auto relative max-w-sm">
          <input
            type="text"
            placeholder="Search batteries (e.g. DIN60, 150Ah)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-full py-2.5 pl-5 pr-10 text-sm text-white focus:outline-none focus:border-[var(--accent-power)] transition-all"
            style={{ fontFamily: "'Syne', sans-serif" }}
          />
          <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="w-full md:w-auto overflow-x-auto pb-2 scrollbar-none">
          <div className="flex gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                type="button"
                className="shrink-0 px-6 py-2.5 rounded-full text-xs tracking-[0.15em] uppercase font-bold transition-all duration-300"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  background:
                    active === cat
                      ? "var(--accent-power)"
                      : "rgba(255,255,255,0.03)",
                  color: active === cat ? "#000" : "var(--text-muted)",
                  border:
                    active === cat
                      ? "1px solid var(--accent-power)"
                      : "1px solid rgba(255,255,255,0.08)",
                  boxShadow:
                    active === cat ? "0 0 20px rgba(255,145,0,0.3)" : "none",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto min-h-[500px]">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.div
                  layout
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
                >
                  <TiltCard>
                    <div className="glass h-full rounded-[2rem] overflow-hidden flex flex-col premium-shadow border border-white/5 transition-colors duration-300 hover:bg-[#0f0f0f]">
                      <div
                        className="h-1"
                        style={{
                          background: `linear-gradient(90deg, ${CAT_TEXT[p.category] ?? "var(--accent-power)"}, transparent)`,
                        }}
                      />
                      <div className="p-8 flex flex-col flex-1">
                        <span
                          className="inline-block self-start px-4 py-1.5 rounded-full text-[10px] tracking-[0.15em] uppercase font-bold mb-6"
                          style={{
                            background:
                              CAT_BG[p.category] ?? "rgba(255,145,0,0.1)",
                            color:
                              CAT_TEXT[p.category] ?? "var(--accent-power)",
                            fontFamily: "'Syne', sans-serif",
                          }}
                        >
                          {p.category}
                        </span>
                        <h3
                          className="font-display mb-4"
                          style={{
                            fontSize: "1.8rem",
                            fontWeight: 400,
                            color: "var(--text-main)",
                            lineHeight: 1.2,
                          }}
                        >
                          {p.name}
                        </h3>
                        <p
                          style={{
                            color: "var(--text-muted)",
                            fontSize: "0.95rem",
                            lineHeight: 1.7,
                            fontFamily: "'Syne', sans-serif",
                          }}
                        >
                          {p.description}
                        </p>

                        <div className="mt-8 grid grid-cols-3 gap-3">
                          {[
                            ["Voltage", p.voltage],
                            ["Capacity", p.capacity],
                            ["Warranty", p.warranty],
                          ].map(([label, val]) => (
                            <div
                              key={label}
                              className="rounded-2xl p-4 text-center border border-white/5 bg-white/[0.02]"
                            >
                              <div
                                className="text-[10px] tracking-widest uppercase mb-1.5 font-bold"
                                style={{
                                  color: "var(--text-muted)",
                                  fontFamily: "'Syne', sans-serif",
                                }}
                              >
                                {label}
                              </div>
                              <div
                                className="text-sm font-bold"
                                style={{
                                  color: "var(--text-main)",
                                  fontFamily: "'Syne', sans-serif",
                                }}
                              >
                                {val}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-auto pt-8">
                          <a
                            href={`https://wa.me/919940018699?text=I'm%20interested%20in%20${encodeURIComponent(p.name)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 w-full py-4 rounded-full font-bold tracking-[0.15em] uppercase text-xs transition-all hover:scale-[1.02]"
                            style={{
                              background: "var(--accent-power)",
                              color: "#000",
                              fontFamily: "'Syne', sans-serif",
                              boxShadow: "0 0 30px rgba(255,145,0,0.2)",
                            }}
                          >
                            Request Quote <ExternalLink size={15} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <p
                style={{
                  color: "var(--text-muted)",
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "1.1rem",
                }}
              >
                No products found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
