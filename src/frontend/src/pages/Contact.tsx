import {
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Helmet } from "react-helmet-async";
import BatteryGrid from "../components/BatteryGrid";
import { useSubmitInquiry } from "../hooks/useQueries";

export default function Contact() {
  const submitMutation = useSubmitInquiry();

  const [form, setForm] = useState(() => {
    const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
    return {
      name: "",
      email: "",
      phone: "",
      subject: params.get("subject") ?? "",
      message: "",
    };
  });
  const [submitted, setSubmitted] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: observer targets don't change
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await submitMutation.mutateAsync(form);
      setSubmitted(true);
      toast.success("Inquiry submitted! We'll contact you soon.");
    } catch {
      toast.error("Something went wrong. Please try again or WhatsApp us.");
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} copied to clipboard!`);
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "var(--text-main)",
    fontFamily: "'Syne', sans-serif",
    fontSize: "0.9rem",
    padding: "12px 16px",
    borderRadius: "10px",
    width: "100%",
    outline: "none",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    marginBottom: "6px",
    fontSize: "0.72rem",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600,
  };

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
        <title>Contact Zentek Enterprises | PowerZone Batteries in Chennai</title>
        <meta name="description" content="Get in touch with Zentek Enterprises for all your PowerZone battery needs. 24/7 support, battery sales, installation, and queries." />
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
              "radial-gradient(ellipse at center top, rgba(247,145,2,0.4) 0%, transparent 60%)",
          }}
        />
        <div className="relative z-10">
          <span
            className="text-xs tracking-widest uppercase font-semibold"
            style={{
              color: "var(--accent-power)",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            Get In Touch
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
            Contact Us
          </h1>
          <p
            className="mt-4 max-w-lg mx-auto"
            style={{
              color: "var(--text-muted)",
              fontFamily: "'Syne', sans-serif",
              lineHeight: 1.7,
            }}
          >
            Reach out for battery inquiries, installation requests, or any
            questions.
          </p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="reveal">
            <h2
              className="font-display mb-8"
              style={{
                fontSize: "2rem",
                fontWeight: 400,
                color: "var(--text-main)",
              }}
            >
              Talk to Us
            </h2>
            <div className="flex flex-col gap-4 mb-10">
              <a
                href="https://wa.me/919940018699"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.primary_button"
                className="glass flex items-center gap-5 p-5 rounded-2xl transition-all"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(34,197,94,0.12)" }}
                >
                  <MessageCircle size={20} style={{ color: "#22c55e" }} />
                </div>
                <div>
                  <div
                    className="text-xs tracking-widest uppercase font-semibold mb-1"
                    style={{
                      color: "var(--text-muted)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    WhatsApp
                  </div>
                  <div
                    className="font-semibold"
                    style={{
                      color: "var(--text-main)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    +91 99400 18699
                  </div>
                  <div
                    className="text-xs mt-1 font-semibold"
                    style={{
                      color: "#22c55e",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    Chat Now →
                  </div>
                </div>
              </a>
              <button
                onClick={() => copyToClipboard("+91 99400 18699", "Phone number")}
                data-ocid="contact.secondary_button"
                className="glass flex items-center gap-5 p-5 rounded-2xl transition-all w-full text-left cursor-pointer hover:scale-[1.02]"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(247,145,2,0.1)" }}
                >
                  <Phone size={20} style={{ color: "var(--accent-power)" }} />
                </div>
                <div>
                  <div
                    className="text-xs tracking-widest uppercase font-semibold mb-1"
                    style={{
                      color: "var(--text-muted)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    Phone
                  </div>
                  <div
                    className="font-semibold"
                    style={{
                      color: "var(--text-main)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    +91 99400 18699
                  </div>
                  <div
                    className="text-xs mt-1 font-semibold opacity-70"
                    style={{
                      color: "var(--text-muted)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    Click to copy
                  </div>
                </div>
              </button>
              <button
                onClick={() => copyToClipboard("zentekenterprises@gmail.com", "Email address")}
                className="glass flex items-center gap-5 p-5 rounded-2xl transition-all w-full text-left cursor-pointer hover:scale-[1.02]"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(74,255,212,0.08)" }}
                >
                  <Mail size={20} style={{ color: "var(--accent-electric)" }} />
                </div>
                <div>
                  <div
                    className="text-xs tracking-widest uppercase font-semibold mb-1"
                    style={{
                      color: "var(--text-muted)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    Email
                  </div>
                  <div
                    className="font-semibold"
                    style={{
                      color: "var(--text-main)",
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "0.875rem",
                    }}
                  >
                    zentekenterprises@gmail.com
                  </div>
                  <div
                    className="text-xs mt-1 font-semibold opacity-70"
                    style={{
                      color: "var(--text-muted)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    Click to copy
                  </div>
                </div>
              </button>
            </div>

          </div>

          {/* Inquiry Form */}
          <div className="reveal">
            <h2
              className="font-display mb-8"
              style={{
                fontSize: "2rem",
                fontWeight: 400,
                color: "var(--text-main)",
              }}
            >
              Send an Inquiry
            </h2>
            {submitted ? (
              <div
                data-ocid="contact.success_state"
                className="glass rounded-2xl p-12 text-center"
                style={{ border: "1px solid rgba(74,255,212,0.2)" }}
              >
                <CheckCircle2
                  size={48}
                  className="mx-auto mb-5"
                  style={{ color: "var(--accent-electric)" }}
                />
                <h3
                  className="font-display mb-3"
                  style={{ fontSize: "1.8rem", color: "var(--text-main)" }}
                >
                  Message Sent!
                </h3>
                <p
                  style={{
                    color: "var(--text-muted)",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  We'll get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="mt-6 text-xs font-semibold uppercase tracking-widest"
                  style={{
                    color: "var(--accent-power)",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                data-ocid="contact.dialog"
                className="glass rounded-2xl p-8 flex flex-col gap-5"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" style={labelStyle}>
                      Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      required
                      data-ocid="contact.input"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" style={labelStyle}>
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 99400 18699"
                      data-ocid="contact.input"
                      style={inputStyle}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" style={labelStyle}>
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    data-ocid="contact.input"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label htmlFor="subject" style={labelStyle}>
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Battery inquiry — 45Ah Automotive"
                    data-ocid="contact.input"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label htmlFor="message" style={labelStyle}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your requirements..."
                    required
                    rows={4}
                    data-ocid="contact.textarea"
                    style={{ ...inputStyle, resize: "vertical" }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitMutation.isPending}
                  data-ocid="contact.submit_button"
                  className="w-full py-4 rounded-xl font-semibold tracking-widest uppercase text-sm transition-all hover:shadow-power disabled:opacity-60"
                  style={{
                    background: "var(--accent-power)",
                    color: "#080808",
                    fontFamily: "'Syne', sans-serif",
                    letterSpacing: "0.1em",
                  }}
                >
                  {submitMutation.isPending ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 size={16} className="animate-spin" /> Sending...
                    </span>
                  ) : (
                    "Submit Inquiry"
                  )}
                </button>
                {submitMutation.isError && (
                  <p
                    data-ocid="contact.error_state"
                    className="text-sm text-center"
                    style={{
                      color: "#f87171",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    Failed to submit. Please try WhatsApp instead.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>


    </div>
  );
}
