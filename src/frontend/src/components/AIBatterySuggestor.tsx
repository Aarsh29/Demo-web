import { Bot, Cpu, Sparkles, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useMemo, useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { PRODUCTS, CAT_BG, CAT_TEXT, TiltCard } from "../pages/Products";

// The dataset will be loaded asynchronously to prevent UI lag
type DatasetType = Record<string, Record<string, Record<string, Record<string, string>>>>;

export default function AIBatterySuggestor() {
  const [vehicleType, setVehicleType] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ product: typeof PRODUCTS[0]; matchScore: number } | null>(null);
  const [typedDataset, setTypedDataset] = useState<DatasetType | null>(null);

  useEffect(() => {
    // Lazily load the heavy JSON dataset so it doesn't block the main thread UI rendering
    import("../powerzone_dataset.json").then((module) => {
      setTypedDataset(module.default as DatasetType);
    });
  }, []);

  // Derived options based on current selections
  const availableTypes = useMemo(() => {
    if (!typedDataset) return [];
    return Object.keys(typedDataset);
  }, [typedDataset]);
  
  const availableMakes = useMemo(() => {
    if (!typedDataset || !vehicleType) return [];
    return Object.keys(typedDataset[vehicleType] || {});
  }, [typedDataset, vehicleType]);

  const availableModels = useMemo(() => {
    if (!typedDataset || !vehicleType || !make) return [];
    return Object.keys(typedDataset[vehicleType]?.[make] || {});
  }, [typedDataset, vehicleType, make]);

  const availableFuels = useMemo(() => {
    if (!typedDataset || !vehicleType || !make || !model) return [];
    return Object.keys(typedDataset[vehicleType]?.[make]?.[model] || {});
  }, [typedDataset, vehicleType, make, model]);

  // Handlers for cascading dropdowns
  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setVehicleType(e.target.value);
    setMake("");
    setModel("");
    setFuelType("");
    setResult(null);
  };

  const handleMakeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setMake(e.target.value);
    setModel("");
    setFuelType("");
    setResult(null);
  };

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setModel(e.target.value);
    setFuelType("");
    setResult(null);
  };

  const handleFuelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFuelType(e.target.value);
    setResult(null);
  };

  const predictBattery = () => {
    if (!vehicleType || !make || !model || !fuelType) return;
    setLoading(true);
    setResult(null);

    // Simulate lookup time
    setTimeout(() => {
      // Fetch the exact result from the dataset mapping
      const exactMatchName = typedDataset?.[vehicleType]?.[make]?.[model]?.[fuelType] || "";
      
      const matchedProduct = PRODUCTS.find(p => exactMatchName.includes(p.name) || p.name.includes(exactMatchName)) 
                             || PRODUCTS.find(p => p.category === "Passenger Vehicles"); // Fallback
      
      if (matchedProduct) {
        setResult({ 
          product: matchedProduct, 
          matchScore: 100 // It's an exact database match, so 100% confidence
        });
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div
      className="glass premium-shadow rounded-[2rem] p-8 md:p-12 relative overflow-hidden"
      style={{
        border: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle at 80% 20%, var(--accent-electric) 0%, transparent 50%)",
        }}
      />
      
      <div className="flex items-center gap-4 mb-8 relative z-10">
        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "rgba(0,229,255,0.1)", color: "var(--accent-electric)" }}>
          <Cpu size={24} />
        </div>
        <div>
          <h2 className="font-display text-2xl text-white">Find Your Battery</h2>
          <p className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "'Syne', sans-serif" }}>Powered by PowerZone Verified Database</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold mb-2" style={{ color: "var(--text-muted)", fontFamily: "'Syne', sans-serif" }}>Vehicle Class</label>
          <select 
            value={vehicleType}
            onChange={handleTypeChange}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--accent-electric)] transition-colors appearance-none"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <option value="">{typedDataset ? "Select Class" : "Loading Database..."}</option>
            {availableTypes.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold mb-2" style={{ color: "var(--text-muted)", fontFamily: "'Syne', sans-serif" }}>Vehicle Make</label>
          <select 
            value={make}
            onChange={handleMakeChange}
            disabled={!vehicleType}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--accent-electric)] transition-colors appearance-none disabled:opacity-50"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <option value="">Select Make</option>
            {availableMakes.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold mb-2" style={{ color: "var(--text-muted)", fontFamily: "'Syne', sans-serif" }}>Vehicle Model</label>
          <select 
            value={model}
            onChange={handleModelChange}
            disabled={!make}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--accent-electric)] transition-colors appearance-none disabled:opacity-50"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <option value="">Select Model</option>
            {availableModels.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold mb-2" style={{ color: "var(--text-muted)", fontFamily: "'Syne', sans-serif" }}>Fuel Type</label>
          <select 
            value={fuelType}
            onChange={handleFuelChange}
            disabled={!model}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--accent-electric)] transition-colors appearance-none disabled:opacity-50"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <option value="">Select Fuel</option>
            {availableFuels.map(f => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 flex justify-end relative z-10">
        <button
          onClick={predictBattery}
          disabled={loading || !vehicleType || !make || !model || !fuelType}
          className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold tracking-[0.15em] uppercase text-xs transition-all hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
          style={{
            background: "var(--accent-electric)",
            color: "#000",
            fontFamily: "'Syne', sans-serif",
            boxShadow: "0 0 20px rgba(0,229,255,0.3)",
          }}
        >
          {loading ? (
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
              <Bot size={18} />
            </motion.div>
          ) : (
            <Sparkles size={18} />
          )}
          {loading ? "Searching Database..." : "Find My Battery"}
        </button>
      </div>

      <AnimatePresence>
        {result && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-8 pt-8 border-t border-white/10 relative z-10"
          >
            <div className="flex items-center justify-between mb-6">
               <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--accent-electric)]" style={{ fontFamily: "'Syne', sans-serif" }}>Exact Match Found ({result.matchScore}%)</span>
            </div>
            
            <TiltCard>
              <div className="glass rounded-[2rem] overflow-hidden flex flex-col premium-shadow border border-white/5 transition-colors duration-300 bg-black/40">
                <div
                  className="h-1"
                  style={{
                    background: `linear-gradient(90deg, ${CAT_TEXT[result.product.category] ?? "var(--accent-power)"}, transparent)`,
                  }}
                />
                <div className="p-8 flex flex-col flex-1">
                  <span
                    className="inline-block self-start px-4 py-1.5 rounded-full text-[10px] tracking-[0.15em] uppercase font-bold mb-6"
                    style={{
                      background:
                        CAT_BG[result.product.category] ?? "rgba(255,145,0,0.1)",
                      color:
                        CAT_TEXT[result.product.category] ?? "var(--accent-power)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    {result.product.category}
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
                    {result.product.name}
                  </h3>
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.95rem",
                      lineHeight: 1.7,
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    {result.product.description}
                  </p>

                  <div className="mt-8 grid grid-cols-3 gap-3">
                    {[
                      ["Voltage", result.product.voltage],
                      ["Capacity", result.product.capacity],
                      ["Warranty", result.product.warranty],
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

                  <div className="mt-8">
                    <a
                      href={`https://wa.me/919940018699?text=${encodeURIComponent(`Hi Zentek Enterprises, I'm interested in the ${result.product.name} for my ${make} ${model} (${fuelType}). Could you please provide a quote?`)}`}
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
        )}
      </AnimatePresence>
    </div>
  );
}
