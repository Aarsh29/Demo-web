import { Clock, MapPin, Phone } from "lucide-react";
import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import BatteryGrid from "../components/BatteryGrid";

const STORES = [
  {
    name: "Ambattur Store",
    address:
      "82/44 Ayapakkam main road, 53, KK Nagar, Ambattur, Chennai, Tamil Nadu 600053, India",
    phone: "+91 99400 18699",
    hours: "Mon–Sat 9am–7pm",
    mapSrc:
      "https://maps.google.com/maps?q=82%2F44%20Ayapakkam%20main%20road%2C%2053%2C%20KK%20Nagar%2C%20Ambattur%2C%20Chennai%2C%20Tamil%20Nadu%20600053%2C%20India&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  {
    name: "Thiruvallur Store",
    address:
      "TNHB, 3662, Kakkalur Bypass Rd, Ma. Po. Si. Nagar, Kakkalur, Tamil Nadu 602001, India",
    phone: "+91 99400 18699",
    hours: "Mon–Sat 9am–7pm",
    mapSrc:
      "https://maps.google.com/maps?q=4WP6%2BQ4%20Kakkalur,%20Tamil%20Nadu&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
];

export default function Locations() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.classList.add("visible");
        }
      },
      { threshold: 0.08 },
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
        <title>Our Locations | Zentek Enterprises - Ambattur & Thiruvallur</title>
        <meta name="description" content="Find Zentek Enterprises stores in Ambattur and Thiruvallur, Chennai. Your local experts for PowerZone batteries, installation, and replacement." />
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
            Find Us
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
            Our Locations
          </h1>
          <p
            className="mt-4 max-w-xl mx-auto"
            style={{
              color: "var(--text-muted)",
              fontFamily: "'Syne', sans-serif",
              lineHeight: 1.7,
            }}
          >
            Visit us at either of our two stores for batteries, installation,
            and expert advice.
          </p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {STORES.map((store, idx) => (
            <div
              key={store.name}
              data-ocid={`locations.item.${idx + 1}`}
              className="reveal glass rounded-2xl overflow-hidden"
              style={{
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
            >
              <div className="h-72 relative">
                <iframe
                  src={store.mapSrc}
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter:
                      "invert(100%) hue-rotate(190deg) brightness(0.75) contrast(1.1) sepia(10%)",
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map for ${store.name}`}
                />
              </div>
              <div className="p-7">
                <div
                  className="inline-block px-3 py-1 rounded-full text-xs tracking-widest uppercase font-semibold mb-4"
                  style={{
                    background: "rgba(247,145,2,0.12)",
                    color: "var(--accent-power)",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  Branch {idx + 1}
                </div>
                <h2
                  className="font-display mb-5"
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 400,
                    color: "var(--text-main)",
                  }}
                >
                  {store.name}
                </h2>
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{ color: "var(--accent-power)" }}
                    />
                    <span
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "0.9rem",
                        fontFamily: "'Syne', sans-serif",
                        lineHeight: 1.6,
                      }}
                    >
                      {store.address}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={16} style={{ color: "var(--accent-power)" }} />
                    <a
                      href={`tel:${store.phone.replace(/\s/g, "")}`}
                      className="transition-colors hover:text-white"
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "0.9rem",
                        fontFamily: "'Syne', sans-serif",
                      }}
                    >
                      {store.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={16} style={{ color: "var(--accent-power)" }} />
                    <span
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "0.9rem",
                        fontFamily: "'Syne', sans-serif",
                      }}
                    >
                      {store.hours}
                    </span>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <a
                    href="https://wa.me/919940018699"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`locations.button.${idx + 1}`}
                    className="flex-1 py-3 rounded-xl text-xs font-semibold tracking-widest uppercase text-center transition-all hover:shadow-power"
                    style={{
                      background: "var(--accent-power)",
                      color: "#080808",
                      fontFamily: "'Syne', sans-serif",
                      letterSpacing: "0.08em",
                    }}
                  >
                    WhatsApp Us
                  </a>
                  <a
                    href="tel:+919940018699"
                    className="flex-1 py-3 rounded-xl text-xs font-semibold tracking-widest uppercase text-center transition-all"
                    style={{
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "var(--text-main)",
                      fontFamily: "'Syne', sans-serif",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
