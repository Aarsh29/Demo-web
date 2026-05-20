import { Loader2 } from "lucide-react";
import type { Inquiry } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useAllInquiries, useIsAdmin } from "../hooks/useQueries";
import BatteryGrid from "../components/BatteryGrid";

function formatTs(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function Admin() {
  const { login, clear, loginStatus, identity, isInitializing } =
    useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();
  const { data: inquiries } = useAllInquiries();

  return (
    <div
      style={{
        background: "var(--bg-primary)",
        minHeight: "100vh",
        paddingTop: "100px",
      }}
    >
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
            Admin Access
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
            Dashboard
          </h1>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          {/* Login Section if not admin */}
          <div className="max-w-md mx-auto w-full">
            <div
              className="glass p-6 rounded-2xl"
              style={{ border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <h3
                className="font-display mb-4"
                style={{ fontSize: "1.2rem", color: "var(--text-main)" }}
              >
                Authentication
              </h3>
              {isInitializing ? (
                <div
                  data-ocid="admin.loading_state"
                  className="flex items-center gap-2"
                  style={{ color: "var(--text-muted)" }}
                >
                  <Loader2 size={16} className="animate-spin" />
                  <span
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "0.85rem",
                    }}
                  >
                    Loading...
                  </span>
                </div>
              ) : identity ? (
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p
                      className="text-xs"
                      style={{
                        color: "var(--text-muted)",
                        fontFamily: "'Syne', sans-serif",
                      }}
                    >
                      Signed in as
                    </p>
                    <p
                      className="text-xs font-mono mt-1 truncate"
                      style={{ color: "var(--accent-electric)" }}
                    >
                      {identity.getPrincipal().toString().slice(0, 24)}...
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => clear()}
                    data-ocid="admin.secondary_button"
                    className="shrink-0 px-4 py-2 rounded-lg text-xs tracking-widest uppercase font-semibold transition-all hover:bg-white/5"
                    style={{
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "var(--text-main)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => login()}
                  disabled={loginStatus === "logging-in"}
                  data-ocid="admin.primary_button"
                  className="w-full py-3 rounded-xl text-xs font-semibold tracking-widest uppercase transition-all hover:shadow-power disabled:opacity-50"
                  style={{
                    background: "var(--accent-power)",
                    color: "#080808",
                    fontFamily: "'Syne', sans-serif",
                    letterSpacing: "0.1em",
                  }}
                >
                  {loginStatus === "logging-in"
                    ? "Signing In..."
                    : "Sign In with Internet Identity"}
                </button>
              )}
            </div>
          </div>

          {/* Admin Panel */}
          {isAdmin && (
            <div
              className="glass rounded-2xl p-8 w-full"
              style={{ border: "1px solid rgba(247,145,2,0.2)" }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "var(--accent-power)" }}
                />
                <h2
                  className="font-display"
                  style={{ fontSize: "1.8rem", color: "var(--text-main)" }}
                >
                  Inquiries
                </h2>
                <span
                  className="ml-auto px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "rgba(247,145,2,0.12)",
                    color: "var(--accent-power)",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  {inquiries?.length ?? 0} total
                </span>
              </div>
              {!inquiries || inquiries.length === 0 ? (
                <div
                  data-ocid="admin.empty_state"
                  className="text-center py-16"
                >
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontFamily: "'Syne', sans-serif",
                    }}
                  >
                    No inquiries yet.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table
                    className="w-full"
                    data-ocid="admin.table"
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "0.85rem",
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          borderBottom: "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        {[
                          "Name",
                          "Email",
                          "Phone",
                          "Subject",
                          "Message",
                          "Time",
                        ].map((h) => (
                          <th
                            key={h}
                            className="text-left pb-4 pr-6"
                            style={{
                              color: "var(--text-muted)",
                              fontWeight: 600,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              fontSize: "0.72rem",
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {inquiries.map((inq: Inquiry, i: number) => (
                        <tr
                          key={`${inq.email}-${i}`}
                          data-ocid={`admin.row.${i + 1}`}
                          style={{
                            borderBottom: "1px solid rgba(255,255,255,0.04)",
                          }}
                        >
                          <td
                            className="py-4 pr-6"
                            style={{
                              color: "var(--text-main)",
                              fontWeight: 500,
                            }}
                          >
                            {inq.name}
                          </td>
                          <td
                            className="py-4 pr-6"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {inq.email}
                          </td>
                          <td
                            className="py-4 pr-6"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {inq.phone}
                          </td>
                          <td
                            className="py-4 pr-6"
                            style={{
                              color: "var(--text-muted)",
                              maxWidth: "150px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {inq.subject}
                          </td>
                          <td
                            className="py-4 pr-6"
                            style={{
                              color: "var(--text-muted)",
                              maxWidth: "200px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {inq.message}
                          </td>
                          <td
                            className="py-4"
                            style={{
                              color: "var(--text-muted)",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {formatTs(inq.timestamp)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
