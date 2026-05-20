import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

export default function Footer() {
  const year = new Date().getFullYear();

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} copied to clipboard!`);
  };

  return (
    <footer
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-1.5 font-display text-2xl mb-5">
              <span style={{ color: "var(--text-main)", fontWeight: 500 }}>
                Zentek
              </span>
              <span style={{ color: "var(--accent-power)", fontWeight: 600 }}>
                Enterprises
              </span>
            </div>
            <p
              style={{
                color: "var(--text-muted)",
                lineHeight: 1.8,
                maxWidth: "320px",
                fontSize: "0.9rem",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              Authorized PowerZone Batteries franchise serving Chennai, Ambattur
              &amp; Thiruvallur with premium battery solutions.
            </p>
            <div className="mt-6">
              <a
                href="https://wa.me/919940018699"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold tracking-widest uppercase transition-all hover:opacity-90"
                style={{
                  background: "var(--accent-power)",
                  color: "#080808",
                  fontFamily: "'Syne', sans-serif",
                }}
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <div>
            <h4
              className="text-xs tracking-widest uppercase mb-5 font-semibold"
              style={{
                color: "var(--text-muted)",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {(
                [
                  "/",
                  "/products",
                  "/services",
                  "/locations",
                  "/contact",
                ] as const
              ).map((href) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="text-sm transition-colors hover:text-white"
                    style={{
                      color: "var(--text-muted)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    {href === "/"
                      ? "Home"
                      : href.slice(1).charAt(0).toUpperCase() + href.slice(2)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-xs tracking-widest uppercase mb-5 font-semibold"
              style={{
                color: "var(--text-muted)",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone
                  size={14}
                  className="mt-1 shrink-0"
                  style={{ color: "var(--accent-power)" }}
                />
                <button
                  onClick={() => copyToClipboard("+91 99400 18699", "Phone number")}
                  title="Click to copy phone number"
                  className="text-sm hover:text-white transition-colors cursor-pointer text-left"
                  style={{
                    color: "var(--text-muted)",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  +91 99400 18699
                </button>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  size={14}
                  className="mt-1 shrink-0"
                  style={{ color: "var(--accent-power)" }}
                />
                <button
                  onClick={() => copyToClipboard("zentekenterprises@gmail.com", "Email address")}
                  title="Click to copy email address"
                  className="text-sm hover:text-white transition-colors break-all cursor-pointer text-left"
                  style={{
                    color: "var(--text-muted)",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  zentekenterprises@gmail.com
                </button>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={14}
                  className="mt-1 shrink-0"
                  style={{ color: "var(--accent-power)" }}
                />
                <span
                  className="text-sm"
                  style={{
                    color: "var(--text-muted)",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  Ambattur &amp; Thiruvallur, Chennai
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-8 flex flex-col items-center justify-center text-center gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p
            className="text-xs"
            style={{
              color: "var(--text-muted)",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            &copy; {year} Zentek Enterprises. Authorized PowerZone Franchise.
          </p>
        </div>
      </div>
    </footer>
  );
}
