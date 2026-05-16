import { useState } from "react";
import { useNavigate } from "react-router";
import { ShieldCheck, Zap, ArrowRight, CheckCircle, BarChart2, Users, Lock, Menu, X } from "lucide-react";
import { useIsMobile } from "../hooks/useIsMobile";

const NAV_LINKS = [
  { label: "Tentang", id: "tentang" },
  { label: "Fitur", id: "fitur" },
  { label: "Untuk Perusahaan", id: "perusahaan" },
];

export function LandingPage() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "var(--font-body)", backgroundColor: "var(--color-bg)", minHeight: "100vh" }}>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-xs)",
      }}>
        <div style={{
          maxWidth: 1160, margin: "0 auto", padding: isMobile ? "0 20px" : "0 40px",
          display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
        }}>
          <div onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer" }}>
            <div style={{ width: 32, height: 32, background: "var(--color-primary)", borderRadius: "var(--radius-sm)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ShieldCheck size={17} color="white" strokeWidth={1.5} />
            </div>
            <span style={{ fontFamily: "var(--font-heading)", color: "var(--color-text)", fontSize: isMobile ? 18 : 20, fontWeight: 700, letterSpacing: "-0.2px" }}>
              InklusiKerja
            </span>
          </div>

          {/* Desktop nav */}
          {!isMobile && (
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
              {NAV_LINKS.map(({ label, id }) => (
                <span key={id} onClick={() => scrollTo(id)}
                  style={{ fontSize: 14, color: "var(--color-text-muted)", cursor: "pointer", fontWeight: 500, transition: "color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--color-primary)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--color-text-muted)")}
                >
                  {label}
                </span>
              ))}
            </div>
          )}

          {/* Desktop auth buttons */}
          {!isMobile ? (
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button onClick={() => navigate("/login")} style={{
                padding: "8px 16px", borderRadius: "var(--radius-md)",
                border: "1.5px solid var(--color-border)",
                background: "var(--color-surface)", color: "var(--color-text-muted)",
                cursor: "pointer", fontSize: 14, fontWeight: 500, fontFamily: "var(--font-body)",
                transition: "all 0.15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--color-border-strong)"; e.currentTarget.style.color = "var(--color-text)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--color-border)"; e.currentTarget.style.color = "var(--color-text-muted)"; }}
              >
                Masuk
              </button>
              <button onClick={() => navigate("/register")} style={{
                padding: "8px 16px", borderRadius: "var(--radius-md)", border: "none",
                background: "var(--color-primary)", color: "white", cursor: "pointer",
                fontSize: 14, fontWeight: 500, fontFamily: "var(--font-body)",
                boxShadow: "var(--shadow-md)", transition: "background 0.15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--color-primary-dark)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "var(--color-primary)"; }}
              >
                Mulai Gratis
              </button>
            </div>
          ) : (
            <button
              onClick={() => setMenuOpen(o => !o)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 6, display: "flex" }}
            >
              {menuOpen ? <X size={22} color="var(--color-text)" /> : <Menu size={22} color="var(--color-text)" />}
            </button>
          )}
        </div>

        {/* Mobile menu dropdown */}
        {isMobile && menuOpen && (
          <div style={{
            background: "var(--color-surface)", borderTop: "1px solid var(--color-border)",
            padding: "16px 20px 20px", display: "flex", flexDirection: "column", gap: 12,
          }}>
            {NAV_LINKS.map(({ label, id }) => (
              <span key={id} onClick={() => scrollTo(id)} style={{ fontSize: 15, color: "var(--color-text)", fontWeight: 500, padding: "6px 0", cursor: "pointer" }}>{label}</span>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button onClick={() => navigate("/login")} style={{
                flex: 1, padding: "10px 0", borderRadius: "var(--radius-md)",
                border: "1.5px solid var(--color-border)",
                background: "var(--color-surface)", color: "var(--color-text-muted)",
                cursor: "pointer", fontSize: 14, fontWeight: 500, fontFamily: "var(--font-body)",
              }}>
                Masuk
              </button>
              <button onClick={() => navigate("/register")} style={{
                flex: 1, padding: "10px 0", borderRadius: "var(--radius-md)", border: "none",
                background: "var(--color-primary)", color: "white",
                cursor: "pointer", fontSize: 14, fontWeight: 500, fontFamily: "var(--font-body)",
              }}>
                Mulai Gratis
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section style={{ background: "var(--color-primary)", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", top: -120, right: -80, width: 560, height: 560, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -160, left: -100, width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(13,84,89,0.6) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)", backgroundSize: "32px 32px", pointerEvents: "none" }} />

        <div style={{
          position: "relative", zIndex: 1, maxWidth: 1160, margin: "0 auto",
          padding: isMobile ? "56px 20px 48px" : "88px 40px 80px",
          display: "flex", alignItems: "center", gap: isMobile ? 0 : 64,
          flexDirection: isMobile ? "column" : "row",
        }}>
          {/* Left */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 7, padding: "6px 14px",
              borderRadius: "var(--radius-full)", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", marginBottom: 24,
            }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#7fffd4" }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.9)", letterSpacing: 0.3 }}>Platform inklusif pertama di Indonesia</span>
            </div>

            <h1 style={{
              fontFamily: "var(--font-heading)",
              fontSize: isMobile ? 34 : "clamp(38px, 4.5vw, 56px)", color: "white",
              lineHeight: 1.1, margin: "0 0 18px", letterSpacing: "-1px",
              textAlign: isMobile ? "center" : "left", fontWeight: 700,
            }}>
              Rekrutmen Inklusif<br />
              <span style={{ color: "rgba(255,255,255,0.75)" }}>& Upah yang Adil</span><br />
              untuk Semua
            </h1>

            <p style={{
              color: "rgba(255,255,255,0.72)", fontSize: isMobile ? 15 : 17, lineHeight: 1.72, margin: "0 0 28px",
              fontWeight: 400, letterSpacing: "-0.1px",
              textAlign: isMobile ? "center" : "left",
            }}>
              Platform pertama di Indonesia yang menggabungkan rekrutmen disabilitas dengan proteksi upah otomatis berbasis UMP/UMK 2026.
            </p>

            <div style={{
              display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 36,
              justifyContent: isMobile ? "center" : "flex-start",
            }}>
              <button onClick={() => navigate("/register")} style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "12px 24px", borderRadius: "var(--radius-md)", border: "none",
                background: "white", color: "var(--color-primary)", cursor: "pointer",
                fontSize: 14, fontWeight: 600, fontFamily: "var(--font-body)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.15)", transition: "all 0.15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--color-primary-light)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "white"; }}
              >
                Mulai sebagai Kandidat <ArrowRight size={15} strokeWidth={2.5} />
              </button>
              <button onClick={() => navigate("/register")} style={{
                padding: "12px 24px", borderRadius: "var(--radius-md)",
                border: "1.5px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.9)",
                cursor: "pointer", fontSize: 14, fontWeight: 500,
                fontFamily: "var(--font-body)", backdropFilter: "blur(8px)",
                transition: "all 0.15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
              >
                Untuk Perusahaan
              </button>
            </div>

            {/* Trust line */}
            <div style={{
              display: "flex", alignItems: "center", gap: isMobile ? 10 : 16,
              flexWrap: "wrap", justifyContent: isMobile ? "center" : "flex-start",
            }}>
              {["Gratis mendaftar", "Tanpa kartu kredit", "Sesuai UU No. 8/2016"].map((item, i) => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {i > 0 && !isMobile && <div style={{ width: 1, height: 14, background: "rgba(255,255,255,0.2)" }} />}
                  <CheckCircle size={13} color="rgba(255,255,255,0.8)" style={{ flexShrink: 0 }} strokeWidth={2.5} />
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Dashboard preview card (desktop only) */}
          {!isMobile && (
            <div style={{ flexShrink: 0, width: 400 }}>
              <div style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "var(--radius-lg)", padding: 24, backdropFilter: "blur(12px)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                  <div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Hasil Matching AI</div>
                    <div style={{ fontSize: 20, color: "white", fontFamily: "var(--font-heading)", fontWeight: 600 }}>Staf Administrasi</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 32, color: "white", lineHeight: 1, fontFamily: "var(--font-heading)", fontWeight: 700 }}>87<span style={{ fontSize: 18 }}>%</span></div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>Kecocokan</div>
                  </div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: "var(--radius-full)", height: 5, marginBottom: 20 }}>
                  <div style={{ width: "87%", height: "100%", borderRadius: "var(--radius-full)", background: "rgba(255,255,255,0.8)" }} />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 }}>Skill Cocok</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {["Microsoft Office", "Komunikasi", "Data Entry"].map(s => (
                      <span key={s} style={{ padding: "4px 10px", borderRadius: "var(--radius-full)", background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)", fontSize: 12, fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>
                <div style={{ padding: "12px 14px", borderRadius: "var(--radius-md)", background: "rgba(22,163,74,0.2)", border: "1px solid rgba(22,163,74,0.4)", display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <ShieldCheck size={16} color="#86efac" strokeWidth={1.5} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#86efac" }}>✓ LAYAK — Memenuhi UMK Jakarta 2026</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>Gaji Rp 5.500.000 ≥ UMK Rp 5.067.381</div>
                  </div>
                </div>
                <div style={{ padding: "10px 14px", borderRadius: "var(--radius-md)", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 8 }}>Rekomendasi Akomodasi</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    {["Screen Reader (NVDA/JAWS)", "Workstation aksesibilitas suara"].map(a => (
                      <div key={a} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <CheckCircle size={12} color="rgba(255,255,255,0.7)" strokeWidth={2.5} />
                        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section id="tentang" style={{ background: "var(--color-surface)", borderBottom: "1px solid var(--color-border)" }}>
        <div style={{
          maxWidth: 1160, margin: "0 auto", padding: isMobile ? "0 20px" : "0 40px",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr",
        }}>
          {[
            { stat: "< 0.01%", label: "Serapan tenaga kerja disabilitas saat ini" },
            { stat: "UU No. 8/2016", label: "Mewajibkan kuota 1–2% tenaga kerja disabilitas" },
            { stat: "Jutaan", label: "Pekerja tidak mengetahui hak upah mereka" },
          ].map((item, i) => (
            <div key={i} style={{
              padding: isMobile ? "24px 0" : "32px 40px",
              borderRight: (!isMobile && i < 2) ? "1px solid var(--color-border)" : "none",
              borderBottom: (isMobile && i < 2) ? "1px solid var(--color-border)" : "none",
              textAlign: "center",
            }}>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: isMobile ? 24 : 30, color: "var(--color-primary)", marginBottom: 6, lineHeight: 1, fontWeight: 700 }}>{item.stat}</div>
              <div style={{ fontSize: 13, color: "var(--color-text-muted)", lineHeight: 1.5, fontWeight: 500 }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ background: "var(--color-bg)", padding: isMobile ? "64px 20px" : "96px 40px" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ display: "inline-block", padding: "4px 14px", borderRadius: "var(--radius-full)", background: "var(--color-primary-light)", color: "var(--color-primary)", fontSize: 12, fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 16 }}>
              Cara Kerja
            </span>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: isMobile ? 28 : 40, color: "var(--color-text)", margin: "0 0 14px",
              letterSpacing: "-0.5px", lineHeight: 1.1, fontWeight: 700,
            }}>
              Tiga Langkah Menuju<br />Pekerjaan yang Layak
            </h2>
            <p style={{ fontSize: 15, color: "var(--color-text-muted)", margin: "0 auto", lineHeight: 1.65, maxWidth: 480 }}>
              Dari pengisian profil hingga laporan kelayakan — semuanya otomatis dan transparan.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr",
            gap: 16,
          }}>
            {[
              { num: "01", icon: <Users size={22} color="var(--color-primary)" strokeWidth={1.5} />, title: "Isi Profil & Lowongan", desc: "Kandidat mengisi skill dan jenis disabilitas. Perusahaan mengunggah deskripsi pekerjaan dan kondisi aksesibilitas kantor.", accent: "var(--color-primary)" },
              { num: "02", icon: <Zap size={22} color="var(--color-warning)" strokeWidth={1.5} />, title: "AI Matching Otomatis", desc: "Model AI berbahasa Indonesia menghitung skor kecocokan dan menghasilkan rekomendasi akomodasi yang spesifik per kandidat.", accent: "var(--color-warning)" },
              { num: "03", icon: <ShieldCheck size={22} color="var(--color-success)" strokeWidth={1.5} />, title: "Laporan + Validasi Upah", desc: "Laporan teknis modifikasi kantor dan validasi upah real-time berbasis UMP/UMK 2026 sesuai lokasi perusahaan.", accent: "var(--color-success)" },
            ].map((step, idx) => (
              <div key={step.num} style={{
                background: "var(--color-surface)", borderRadius: "var(--radius-lg)",
                padding: isMobile ? "24px 20px" : "28px 24px",
                boxShadow: "var(--shadow-sm)",
                border: "1px solid var(--color-border)",
                position: "relative", overflow: "hidden",
                transition: "box-shadow 0.2s ease, border-color 0.2s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "var(--shadow-md)"; e.currentTarget.style.borderColor = "var(--color-border-strong)"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "var(--shadow-sm)"; e.currentTarget.style.borderColor = "var(--color-border)"; }}
              >
                <div style={{ position: "absolute", top: -8, right: 16, fontSize: 72, color: "var(--color-surface-raised)", lineHeight: 1, userSelect: "none", pointerEvents: "none", fontWeight: 700, fontFamily: "var(--font-heading)" }}>
                  {step.num}
                </div>
                <div style={{ width: 44, height: 44, borderRadius: "var(--radius-md)", background: "var(--color-surface-raised)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  {step.icon}
                </div>
                <div style={{ display: "inline-block", padding: "3px 10px", borderRadius: "var(--radius-full)", background: "var(--color-primary-light)", color: "var(--color-primary)", fontSize: 11, fontWeight: 700, letterSpacing: 0.5, marginBottom: 10 }}>
                  Langkah {idx + 1}
                </div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 16, fontWeight: 600, color: "var(--color-text)", margin: "0 0 8px", letterSpacing: "-0.2px", lineHeight: 1.3 }}>{step.title}</h3>
                <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE CARDS ── */}
      <section id="fitur" style={{ background: "var(--color-surface)", padding: isMobile ? "64px 20px" : "96px 40px" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <div style={{
            display: "flex", alignItems: "flex-start",
            justifyContent: isMobile ? "center" : "space-between",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? 16 : 48, marginBottom: 48,
            textAlign: isMobile ? "center" : "left",
          }}>
            <div>
              <span style={{ display: "inline-block", padding: "4px 14px", borderRadius: "var(--radius-full)", background: "var(--color-primary-light)", color: "var(--color-primary)", fontSize: 12, fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 14 }}>
                Fitur Unggulan
              </span>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: isMobile ? 28 : 40, color: "var(--color-text)", margin: 0, letterSpacing: "-0.5px", lineHeight: 1.1, fontWeight: 700 }}>
                Dua Solusi Kuat<br />dalam Satu Platform
              </h2>
            </div>
            <p style={{ fontSize: 15, color: "var(--color-text-muted)", lineHeight: 1.75, maxWidth: 360, margin: 0, flexShrink: 0 }}>
              InklusiKerja bukan sekadar job board. Ini adalah sistem lengkap yang melindungi hak kandidat dan membantu perusahaan menjadi inklusif secara terstruktur.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 16 }}>
            {/* Feature 1 */}
            <div style={{
              borderRadius: "var(--radius-lg)", padding: isMobile ? "28px 24px" : 36,
              background: "var(--color-primary-light)",
              border: "1.5px solid var(--color-border)",
              position: "relative", overflow: "hidden",
              boxShadow: "var(--shadow-sm)",
            }}>
              <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(18,116,122,0.06)", pointerEvents: "none" }} />
              <div style={{ width: 48, height: 48, borderRadius: "var(--radius-md)", background: "rgba(18,116,122,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                <BarChart2 size={24} color="var(--color-primary)" strokeWidth={1.5} />
              </div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: isMobile ? 18 : 22, fontWeight: 600, color: "var(--color-text)", margin: "0 0 10px", letterSpacing: "-0.3px", lineHeight: 1.2 }}>Pencocokan Skill Cerdas</h3>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.75, margin: "0 0 20px" }}>
                Model AI berbahasa Indonesia mencocokkan skill kandidat dengan lowongan dan merekomendasikan akomodasi kerja yang spesifik — screen reader, workstation ergonomis, hingga sistem visual alert.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {["Skor kecocokan transparan 0–100%", "Akomodasi per jenis disabilitas", "Analisis gap skill otomatis"].map(item => (
                  <li key={item} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <CheckCircle size={15} color="var(--color-primary)" strokeWidth={2.5} style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: "var(--color-text-muted)", fontWeight: 500 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Feature 2 */}
            <div style={{
              borderRadius: "var(--radius-lg)", padding: isMobile ? "28px 24px" : 36,
              background: "var(--color-surface-raised)",
              border: "1.5px solid var(--color-border)",
              position: "relative", overflow: "hidden",
              boxShadow: "var(--shadow-sm)",
            }}>
              <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(18,116,122,0.04)", pointerEvents: "none" }} />
              {!isMobile && (
                <div style={{ position: "absolute", top: 20, right: 20, padding: "3px 10px", borderRadius: "var(--radius-full)", background: "var(--color-primary)", color: "white", fontSize: 10, fontWeight: 700, letterSpacing: 1 }}>
                  UNGGULAN
                </div>
              )}
              <div style={{ width: 48, height: 48, borderRadius: "var(--radius-md)", background: "rgba(18,116,122,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                <Lock size={22} color="var(--color-primary)" strokeWidth={1.5} />
              </div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: isMobile ? 18 : 22, fontWeight: 600, color: "var(--color-text)", margin: "0 0 10px", letterSpacing: "-0.3px", lineHeight: 1.2 }}>Smart Wage Guard</h3>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.75, margin: "0 0 20px" }}>
                Validasi otomatis apakah gaji yang ditawarkan memenuhi UMP/UMK 2026 berdasarkan lokasi perusahaan. Transparan, real-time, dan berbasis hukum yang berlaku.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {["Data UMK 7 kota besar Indonesia", "Validasi real-time saat posting lowongan", "Berbasis Peraturan Gubernur 2026"].map(item => (
                  <li key={item} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <CheckCircle size={15} color="var(--color-success)" strokeWidth={2.5} style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: "var(--color-text-muted)", fontWeight: 500 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section id="perusahaan" style={{ background: "var(--color-primary)", padding: isMobile ? "60px 20px" : "80px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.06)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -100, left: -60, width: 360, height: 360, borderRadius: "50%", background: "rgba(13,84,89,0.5)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: isMobile ? 28 : 42, color: "white", margin: "0 0 16px", letterSpacing: "-0.5px", lineHeight: 1.1, fontWeight: 700 }}>
            Siap Memulai Rekrutmen<br />yang Lebih Adil?
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", margin: "0 0 32px", lineHeight: 1.7 }}>
            Bergabung sebagai kandidat atau perusahaan. Gratis selamanya untuk fitur dasar.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => navigate("/register")} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "12px 28px", borderRadius: "var(--radius-md)", border: "none",
              background: "white", color: "var(--color-primary)", cursor: "pointer",
              fontSize: 15, fontWeight: 600, fontFamily: "var(--font-body)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)", transition: "background 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--color-primary-light)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "white"; }}
            >
              Daftar Gratis <ArrowRight size={16} strokeWidth={2.5} />
            </button>
            <button onClick={() => navigate("/login")} style={{
              padding: "12px 28px", borderRadius: "var(--radius-md)",
              border: "1.5px solid rgba(255,255,255,0.25)",
              background: "transparent", color: "rgba(255,255,255,0.85)",
              cursor: "pointer", fontSize: 15, fontWeight: 500,
              fontFamily: "var(--font-body)", transition: "all 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
            >
              Sudah punya akun? Masuk
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "var(--color-text)", padding: isMobile ? "24px 20px" : "28px 40px" }}>
        <div style={{
          maxWidth: 1160, margin: "0 auto",
          display: "flex", alignItems: isMobile ? "flex-start" : "center",
          justifyContent: "space-between",
          flexDirection: isMobile ? "column" : "row",
          gap: isMobile ? 16 : 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{ width: 28, height: 28, background: "var(--color-primary)", borderRadius: "var(--radius-sm)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ShieldCheck size={14} color="white" strokeWidth={1.5} />
            </div>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 17, fontFamily: "var(--font-heading)", fontWeight: 600 }}>InklusiKerja</span>
          </div>
          <div style={{ display: "flex", gap: isMobile ? 20 : 32, flexWrap: "wrap" }}>
            <span onClick={() => navigate("/verified-employers")} style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", cursor: "pointer", fontWeight: 500, transition: "color 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
            >Perusahaan Terverifikasi</span>
            {["Privasi", "Ketentuan", "Kontak"].map(link => (
              <span key={link} style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", cursor: "pointer", fontWeight: 500 }}>{link}</span>
            ))}
          </div>
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.25)" }}>© 2026 InklusiKerja</span>
        </div>
      </footer>
    </div>
  );
}
