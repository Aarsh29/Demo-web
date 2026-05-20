import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import {
  BatteryCharging,
  Headset,
  RefreshCcw,
  ShieldCheck,
  Stethoscope,
  Truck,
  Wrench,
  FileSignature
} from "lucide-react";
import BatteryGrid from "../components/BatteryGrid";

const SERVICES = [
  {
    icon: BatteryCharging,
    title: "Battery Sales",
    desc: "Wide range of PowerZone automotive, inverter, solar, and commercial batteries at competitive prices with manufacturer warranty.",
    highlight: "power",
  },
  {
    icon: Wrench,
    title: "Free Installation",
    desc: "Professional battery installation at our stores or at your doorstep across Chennai, Ambattur, and Thiruvallur.",
    highlight: "electric",
  },
  {
    icon: Stethoscope,
    title: "Battery Testing",
    desc: "Free health check and diagnostic test for your existing battery. Know when it's time to replace before you're stranded.",
    highlight: "power",
  },
  {
    icon: RefreshCcw,
    title: "Old Battery Exchange",
    desc: "Exchange your old battery and get an attractive discount on your new PowerZone purchase. Eco-responsible disposal included.",
    highlight: "electric",
  },
  {
    icon: FileSignature,
    title: "AMC Contracts",
    desc: "Annual Maintenance Contracts for fleet operators, commercial clients, and businesses with large battery requirements.",
    highlight: "power",
  },
  {
    icon: Truck,
    title: "Home Delivery",
    desc: "Fast and safe delivery of batteries across Chennai, Ambattur, and Thiruvallur. Delivered to your door.",
    highlight: "electric",
  },
  {
    icon: ShieldCheck,
    title: "Warranty Service",
    desc: "Hassle-free warranty claims processed through the pan-India PowerZone dealer network. Your purchase is always protected.",
    highlight: "power",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    desc: "Emergency battery support on WhatsApp and phone for our customers. We're always available when you need us most.",
    highlight: "electric",
  },
];

export default function Services() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.classList.add("visible");
        }
      },
      { threshold: 0.1 },
    );
    const revealTargets = pageRef.current?.querySelectorAll(".reveal") ?? [];
    for (const t of revealTargets) {
      observer.observe(t);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={pageRef}
      style={{
        background: "var(--bg-primary)",
        minHeight: "100vh",
        paddingTop: "100px",
      }}
    >
      <Helmet>
        <title>Services & Support | Zentek Enterprises</title>
        <meta name="description" content="End-to-end battery solutions by Zentek Enterprises. Professional battery installation, testing, old battery exchange, AMC contracts, and home delivery in Chennai." />
      </Helmet>
      <section
        className="py-20 px-6 text-center relative overflow-hidden"
        style={{ background: "var(--bg-secondary)" }}
      >
        <BatteryGrid />
        <div
          className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse at center top, rgba(74,255,212,0.3) 0%, transparent 60%)",
          }}
        />
        <div className="relative z-10">
          <span
            className="text-xs tracking-widest uppercase font-semibold"
            style={{
              color: "var(--accent-electric)",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            What We Offer
          </span>
          <h1
            className="font-display mt-4"
            style={{
              fontSize: "clamp(2.5rem,6vw,5rem)",
              fontWeight: 300,
              color: "var(--text-main)",
              letterSpacing: "-0.02em",
            }}
          >
            Our Services
          </h1>
          <p
            className="mt-4 max-w-xl mx-auto"
            style={{
              color: "var(--text-muted)",
              fontFamily: "'Syne', sans-serif",
              lineHeight: 1.7,
            }}
          >
            End-to-end battery solutions from sales to installation,
            maintenance, and 24/7 support.
          </p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
            {SERVICES.map((s, idx) => (
              <div
                key={s.title}
                data-ocid={`services.item.${idx + 1}`}
                className={`reveal glass rounded-2xl p-7 flex flex-col transition-all duration-300 ${idx < 2 ? "lg:col-span-2" : ""}`}
                style={{
                  border: "1px solid rgba(255,255,255,0.06)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                }}
              >
                <div
                  className="mb-5 w-16 h-16 flex items-center justify-center rounded-2xl"
                  style={{
                    background:
                      s.highlight === "power"
                        ? "rgba(247,145,2,0.08)"
                        : "rgba(74,255,212,0.08)",
                    color:
                      s.highlight === "power"
                        ? "var(--accent-power)"
                        : "var(--accent-electric)",
                  }}
                >
                  <s.icon size={28} strokeWidth={1.5} />
                </div>
                <h3
                  className="font-display mb-3"
                  style={{
                    fontSize: "1.3rem",
                    fontWeight: 500,
                    color: "var(--text-main)",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  className="flex-1"
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.875rem",
                    lineHeight: 1.7,
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  {s.desc}
                </p>
                <div
                  className="mt-6 pt-5"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <a
                    href={`https://wa.me/919940018699?text=${encodeURIComponent(`Hi Zentek Enterprises, I'm interested in your ${s.title} service. Could you please provide more details and a quote?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`services.button.${idx + 1}`}
                    className="inline-flex items-center text-xs font-semibold tracking-widest uppercase transition-all px-5 py-3 rounded-xl hover:scale-105"
                    style={{
                      background: s.highlight === "power" ? "rgba(247,145,2,0.1)" : "rgba(74,255,212,0.1)",
                      border: "1px solid " + (s.highlight === "power" ? "rgba(247,145,2,0.3)" : "rgba(74,255,212,0.3)"),
                      color:
                        s.highlight === "power"
                          ? "var(--accent-power)"
                          : "var(--accent-electric)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    Request Quote →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-20 px-6 text-center reveal"
        style={{
          background: "var(--bg-secondary)",
          borderTop: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(2rem,4vw,3.5rem)",
            fontWeight: 300,
            color: "var(--text-main)",
          }}
        >
          Need a Custom Solution?
        </h2>
        <p
          className="mt-4 mb-10 max-w-md mx-auto"
          style={{
            color: "var(--text-muted)",
            fontFamily: "'Syne', sans-serif",
          }}
        >
          Talk to our experts for fleet, commercial, or specialized battery
          requirements.
        </p>
        <a
          href="https://wa.me/919940018699"
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="services.primary_button"
          className="inline-flex items-center gap-3 px-10 py-4 rounded-xl font-semibold tracking-widest uppercase text-sm transition-all hover:shadow-power"
          style={{
            background: "var(--accent-power)",
            color: "#080808",
            fontFamily: "'Syne', sans-serif",
            letterSpacing: "0.1em",
          }}
        >
          Chat on WhatsApp
        </a>
      </section>
    </div>
  );
}
