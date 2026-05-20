import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Globe,
  Headphones,
  Shield,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { Helmet } from "react-helmet-async";
import BatteryGrid from "../components/BatteryGrid";

const FEATURES = [
  {
    icon: Shield,
    title: "Authorized Franchise",
    desc: "Official PowerZone dealer with genuine products and manufacturer warranty.",
  },
  {
    icon: Wrench,
    title: "Expert Installation",
    desc: "Trained technicians for safe and professional battery installation.",
  },
  {
    icon: Globe,
    title: "Pan-India Warranty",
    desc: "Warranty honored across the entire PowerZone dealer network in India.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    desc: "Same-day delivery across Chennai, Ambattur, and Thiruvallur.",
  },
  {
    icon: Headphones,
    title: "After-Sales Support",
    desc: "Dedicated support team for all post-purchase queries and services.",
  },
  {
    icon: Clock,
    title: "10+ Years Trust",
    desc: "Serving Chennai with reliable power solutions for over a decade.",
  },
];

const MARQUEE = [
  "ZENTEK ENTERPRISES",
  "POWERZONE AUTHORIZED",
  "SINCE 2006",
  "CHENNAI",
  "AMBATTUR",
  "THIRUVALLUR",
];

const HIGHLIGHTS = [
  {
    img: "https://www.powerzoneworld.com/wp-content/uploads/2025/04/passenger-vehicle-intro.png",
    category: "Passenger Vehicles",
    title: "PowerZone Passenger",
    desc: "High CCA for reliable starts in any weather. Maintenance-free design for modern vehicles.",
    delay: 0,
  },
  {
    img: "https://www.powerzoneworld.com/wp-content/uploads/2025/06/hups-intro-image.png",
    category: "Inverters & Home UPS",
    title: "PowerZone Inverters",
    desc: "Long-life tubular batteries for uninterrupted power backup for homes and offices.",
    delay: 0.1,
  },
  {
    img: "https://www.powerzoneworld.com/wp-content/uploads/2025/06/commercial-vehicle-intro.jpg",
    category: "Commercial",
    title: "PowerZone Commercial",
    desc: "Optimized for heavy-duty trucks and farm vehicles, providing rugged and reliable power.",
    delay: 0.2,
  },
  {
    img: "https://www.powerzoneworld.com/wp-content/uploads/2025/06/two-wheeler-intro-image.png",
    category: "Two-Wheelers",
    title: "PowerZone Two-Wheeler",
    desc: "Compact VRLA batteries designed for effortless starts and extended longevity.",
    delay: 0.3,
  },
];

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(10px)`;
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
        transition: "transform 0.15s ease-out",
        transformStyle: "preserve-3d",
        height: "100%",
      }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <article>
      <Helmet>
        <title>Zentek Enterprises | Authorized PowerZone Batteries in Chennai</title>
        <meta name="description" content="Zentek Enterprises is the premier authorized PowerZone battery franchise in Chennai, Ambattur, and Thiruvallur. Get expert installation and pan-India warranty." />
        <meta name="keywords" content="PowerZone battery Chennai, buy car battery Ambattur, inverter battery Thiruvallur, two-wheeler battery shop, commercial vehicle battery, Zentek Enterprises, auto rickshaw battery, battery replacement near me" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Zentek Enterprises | Authorized PowerZone Batteries" />
        <meta property="og:description" content="Premier authorized PowerZone battery franchise in Chennai, Ambattur, and Thiruvallur. Expert installation and pan-India warranty." />
        <meta property="og:site_name" content="Zentek Enterprises" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Zentek Enterprises | Authorized PowerZone Batteries" />
        <meta name="twitter:description" content="Premier authorized PowerZone battery franchise in Chennai, Ambattur, and Thiruvallur. Expert installation and pan-India warranty." />
        
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AutoPartsStore",
            "name": "Zentek Enterprises",
            "image": "https://www.powerzoneworld.com/wp-content/uploads/2025/04/passenger-vehicle-intro.png",
            "@id": "",
            "url": "https://zentekenterprises.com",
            "telephone": "+919940018699",
            "address": [
              {
                "@type": "PostalAddress",
                "streetAddress": "82/44 Ayapakkam main road, 53, KK Nagar",
                "addressLocality": "Ambattur, Chennai",
                "addressRegion": "TN",
                "postalCode": "600053",
                "addressCountry": "IN"
              },
              {
                "@type": "PostalAddress",
                "streetAddress": "TNHB, 3662, Kakkalur Bypass Rd, Ma. Po. Si. Nagar",
                "addressLocality": "Kakkalur",
                "addressRegion": "TN",
                "postalCode": "602001",
                "addressCountry": "IN"
              }
            ],
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 13.1143,
              "longitude": 80.1548
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
              ],
              "opens": "09:00",
              "closes": "19:00"
            },
            "sameAs": [
              "https://wa.me/919940018699"
            ]
          })}
        </script>
      </Helmet>
      {/* Hero */}
      <section
        className="hero-gradient relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ paddingTop: "120px", paddingBottom: "80px", background: "var(--bg-primary)" }}
      >
        <BatteryGrid />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className="inline-block px-5 py-2 rounded-full text-[10px] md:text-xs tracking-[0.2em] uppercase mb-10 font-bold premium-shadow"
              style={{
                background: "rgba(255,145,0,0.1)",
                border: "1px solid rgba(255,145,0,0.3)",
                color: "var(--accent-power)",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              Authorized PowerZone Franchise — Chennai
            </span>
          </motion.div>

          <motion.h1
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1, delayChildren: 0.1 },
              },
            }}
            initial="hidden"
            animate="show"
            className="font-display flex flex-wrap justify-center gap-[clamp(1rem,2vw,1.5rem)]"
            style={{
              fontSize: "clamp(3.5rem,8vw,7rem)",
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
              color: "var(--text-main)",
            }}
          >
            <div className="overflow-hidden inline-block">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 70 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
              >
                Zentek
              </motion.span>
            </div>
            <div className="overflow-hidden inline-block">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 70 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                style={{
                  color: "var(--accent-power)",
                  fontWeight: 600,
                }}
              >
                Enterprises
              </motion.span>
            </div>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 mb-12 max-w-2xl mx-auto"
            style={{
              color: "var(--text-muted)",
              fontSize: "clamp(1.1rem,2vw,1.25rem)",
              lineHeight: 1.7,
              fontFamily: "'Syne', sans-serif",
              fontWeight: 400,
            }}
          >
            Premium automotive, inverter, solar, and commercial batteries.
            <br className="hidden sm:block" /> Backed by PowerZone's pan-India
            warranty network.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            <Link
              to="/products"
              className="group flex items-center gap-3 px-10 py-5 rounded-full font-bold tracking-[0.15em] uppercase text-sm transition-all duration-300 hover:scale-105"
              style={{
                background: "var(--accent-power)",
                color: "#000",
                fontFamily: "'Syne', sans-serif",
                boxShadow: "0 0 40px rgba(255,145,0,0.3)",
              }}
            >
              Explore Products{" "}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href="https://wa.me/919940018699"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-10 py-5 rounded-full font-bold tracking-[0.15em] uppercase text-sm transition-all duration-300 hover:bg-white/5"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                color: "var(--text-main)",
                fontFamily: "'Syne', sans-serif",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              WhatsApp Us
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-24 grid grid-cols-3 gap-8 max-w-xl mx-auto border-t border-white/5 pt-12"
          >
            {[
              ["10+", "Years"],
              ["5000+", "Customers"],
              ["2", "Branches"],
            ].map(([num, label]) => (
              <div key={label} className="text-center">
                <div
                  className="font-display"
                  style={{
                    fontSize: "clamp(2rem,4vw,2.8rem)",
                    fontWeight: 400,
                    color: "var(--text-main)",
                  }}
                >
                  {num}
                </div>
                <div
                  className="text-[10px] md:text-xs tracking-[0.2em] uppercase mt-2 font-bold"
                  style={{
                    color: "var(--accent-power)",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div
        className="overflow-hidden py-6"
        style={{
          background: "rgba(255,145,0,0.03)",
          borderTop: "1px solid rgba(255,145,0,0.08)",
          borderBottom: "1px solid rgba(255,145,0,0.08)",
        }}
      >
        <div className="animate-marquee flex whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((text, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static marquee duplication needs index
            <span key={`${text}-${i}`} className="flex items-center">
              <span
                className="text-sm tracking-[0.2em] uppercase font-bold px-8"
                style={{
                  color: "var(--text-muted)",
                  fontFamily: "'Syne', sans-serif",
                }}
              >
                {text}
              </span>
              <span style={{ color: "var(--accent-power)", opacity: 0.5 }}>
                ⯁
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Product Highlights */}
      <section
        className="py-32 px-6"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span
              className="px-5 py-2 rounded-full text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold"
              style={{
                color: "var(--accent-electric)",
                background: "rgba(0,229,255,0.05)",
                border: "1px solid rgba(0,229,255,0.2)",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              Our Premium Range
            </span>
            <h2
              className="font-display mt-8"
              style={{
                fontSize: "clamp(2.8rem,5vw,4.5rem)",
                fontWeight: 400,
                color: "var(--text-main)",
                letterSpacing: "-0.02em",
              }}
            >
              Battery Solutions
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHLIGHTS.map((p) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: p.delay }}
              >
                <TiltCard>
                  <div
                    className="glass rounded-[2rem] overflow-hidden group cursor-pointer h-full flex flex-col premium-shadow transition-all duration-500"
                    style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <div className="relative overflow-hidden h-64 bg-black">
                      <img
                        src={p.img}
                        alt={p.title}
                        className="w-full h-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
                      />
                      <div
                        className="absolute inset-0 transition-opacity duration-500"
                        style={{
                          background:
                            "linear-gradient(to top, #0a0a0a 0%, transparent 80%)",
                        }}
                      />
                      <div className="absolute top-5 left-5 z-10">
                        <span
                          className="text-[10px] tracking-[0.15em] uppercase px-4 py-2 rounded-full font-bold"
                          style={{
                            background: "rgba(0,0,0,0.6)",
                            border: "1px solid rgba(255,255,255,0.15)",
                            color: "#fff",
                            backdropFilter: "blur(8px)",
                            fontFamily: "'Syne', sans-serif",
                          }}
                        >
                          {p.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-8 flex flex-col flex-1 bg-[#0a0a0a] group-hover:bg-[#0f0f0f] transition-colors duration-500">
                      <h3
                        className="font-display mb-4"
                        style={{
                          fontSize: "2rem",
                          fontWeight: 400,
                          color: "var(--text-main)",
                          lineHeight: 1.1,
                        }}
                      >
                        {p.title}
                      </h3>
                      <p
                        className="flex-1"
                        style={{
                          color: "var(--text-muted)",
                          fontSize: "0.95rem",
                          lineHeight: 1.6,
                          fontFamily: "'Syne', sans-serif",
                        }}
                      >
                        {p.desc}
                      </p>
                      <Link
                        to="/products"
                        className="inline-flex items-center gap-2 mt-8 text-xs font-bold tracking-[0.2em] uppercase group/link"
                        style={{
                          color: "var(--accent-power)",
                          fontFamily: "'Syne', sans-serif",
                        }}
                      >
                        View Details{" "}
                        <ChevronRight
                          size={16}
                          className="transition-transform group-hover/link:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Zentek */}
      <section
        className="py-32 px-6"
        style={{ background: "var(--bg-tertiary)" }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span
              className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold"
              style={{
                color: "var(--accent-power)",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              Why Choose Us
            </span>
            <h2
              className="font-display mt-6"
              style={{
                fontSize: "clamp(2.8rem,5vw,4.5rem)",
                fontWeight: 400,
                color: "var(--text-main)",
                letterSpacing: "-0.02em",
              }}
            >
              The Zentek Advantage
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              >
                <div className="glass p-10 rounded-[2.5rem] transition-all duration-300 hover:bg-white/5 premium-shadow h-full border border-white/5">
                  <div
                    className="w-16 h-16 rounded-3xl flex items-center justify-center mb-8"
                    style={{
                      background: "rgba(255,145,0,0.1)",
                      color: "var(--accent-power)",
                    }}
                  >
                    <f.icon size={28} strokeWidth={1.5} />
                  </div>
                  <h3
                    className="font-display mb-4"
                    style={{
                      fontSize: "1.8rem",
                      fontWeight: 400,
                      color: "var(--text-main)",
                    }}
                  >
                    {f.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "1rem",
                      lineHeight: 1.7,
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof CTA */}
      <section
        className="py-32 px-6 text-center relative overflow-hidden"
        style={{ background: "var(--bg-primary)" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,145,0,0.15) 0%, transparent 70%)",
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="flex justify-center gap-2 mb-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                style={{ color: "var(--accent-power)", fontSize: "1.8rem" }}
              >
                ★
              </span>
            ))}
          </div>
          <h2
            className="font-display mb-10"
            style={{
              fontSize: "clamp(2.2rem,6vw,4rem)",
              fontWeight: 400,
              color: "var(--text-main)",
              lineHeight: 1.1,
            }}
          >
            "Trusted by thousands of homes <br className="hidden md:block" />{" "}
            and businesses across Chennai."
          </h2>
          <div className="mt-14 flex flex-col sm:flex-row gap-5 justify-center mt-12">
            <Link
              to="/contact"
              className="px-12 py-5 rounded-full font-bold tracking-[0.15em] uppercase text-sm transition-all hover:scale-105"
              style={{
                background: "var(--accent-power)",
                color: "#000",
                fontFamily: "'Syne', sans-serif",
                boxShadow: "0 0 40px rgba(255,145,0,0.2)",
              }}
            >
              Get a Quote
            </Link>
            <Link
              to="/locations"
              className="px-12 py-5 rounded-full font-bold tracking-[0.15em] uppercase text-sm transition-all hover:bg-white/5"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                color: "var(--text-main)",
                fontFamily: "'Syne', sans-serif",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              Find Our Stores
            </Link>
          </div>
        </motion.div>
      </section>
    </article>
  );
}
