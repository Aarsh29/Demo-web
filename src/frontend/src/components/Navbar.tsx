import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: setMobileOpen is stable
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav
        className="mx-4 mt-3 rounded-xl transition-colors duration-500"
        style={{
          background: scrolled ? "rgba(8,8,8,0.92)" : "rgba(8,8,8,0.65)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.6)" : "none",
          transform: "translateZ(0)",
          willChange: "background-color, box-shadow",
        }}
      >
        <div className="flex items-center justify-between px-6 py-3">
          <Link to="/" data-ocid="nav.link" className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 font-display text-2xl transition-opacity hover:opacity-80">
              <span style={{ color: "var(--text-main)", fontWeight: 500 }}>
                Zentek
              </span>
              <span style={{ color: "var(--accent-power)", fontWeight: 600 }}>
                Enterprises
              </span>
            </div>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  data-ocid="nav.link"
                  className="relative px-4 py-2 text-sm rounded-lg transition-colors duration-200 group"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    color:
                      location.pathname === link.href
                        ? "var(--accent-power)"
                        : "var(--text-muted)",
                    letterSpacing: "0.12em",
                    fontSize: "0.72rem",
                    textTransform: "uppercase",
                    fontWeight: 600,
                  }}
                >
                  <span className="relative z-10 group-hover:text-white transition-colors duration-200">
                    {link.label}
                  </span>
                  {location.pathname === link.href && (
                    <span
                      className="absolute inset-0 rounded-lg"
                      style={{ background: "rgba(247,145,2,0.08)" }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <a
            href="https://wa.me/919940018699"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="nav.primary_button"
            className="hidden md:flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:opacity-90"
            style={{
              background: "var(--accent-power)",
              color: "#080808",
              fontFamily: "'Syne', sans-serif",
              letterSpacing: "0.1em",
            }}
          >
            WhatsApp
          </a>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            style={{ color: "var(--text-main)" }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div
            className="md:hidden px-4 pb-4 pt-2"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    data-ocid="nav.link"
                    className="block px-4 py-3 rounded-lg text-sm transition-colors"
                    style={{
                      color:
                        location.pathname === link.href
                          ? "var(--accent-power)"
                          : "var(--text-muted)",
                      fontFamily: "'Syne', sans-serif",
                      letterSpacing: "0.1em",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      fontWeight: 600,
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="https://wa.me/919940018699"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="nav.primary_button"
                  className="block text-center px-4 py-3 rounded-lg text-xs font-semibold tracking-widest uppercase"
                  style={{
                    background: "var(--accent-power)",
                    color: "#080808",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
