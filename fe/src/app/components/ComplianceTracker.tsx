import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { AlertTriangle, CheckCircle2, XCircle, FilePlus, Download, Users } from "lucide-react";
import { useIsMobile } from "../hooks/useIsMobile";

const COMPLIANCE_SCORE = 68;

const JOBS_DATA = [
  { title: "UI Designer", disability: "Tunanetra", city: "Jakarta", province: "DKI Jakarta", offered: 5500000, umk: 5067381 },
  { title: "Frontend Developer", disability: "Tunarungu", city: "Bandung", province: "Jawa Barat", offered: 4800000, umk: 4482914 },
  { title: "Admin", disability: "Tunadaksa", city: "Jakarta", province: "DKI Jakarta", offered: 4500000, umk: 5067381 },
];

const TIMELINE = [
  { label: "Hari ini", text: "Lowongan 'UI Designer' divalidasi — LAYAK (UMK+8%)", type: "success" },
  { label: "3 hari lalu", text: "Peringatan: Lowongan 'Admin' gaji di bawah UMK Jakarta", type: "warning" },
  { label: "1 minggu lalu", text: "Rekrutmen kandidat disabilitas berhasil (Tunanetra, Frontend Dev)", type: "teal" },
  { label: "2 minggu lalu", text: "Laporan kepatuhan bulanan digenerate", type: "neutral" },
];

function ScoreArc({ score }: { score: number }) {
  const size = 140, stroke = 10;
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 80 ? "var(--color-primary)" : score >= 50 ? "var(--color-warning)" : "var(--color-danger)";

  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-border)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: "var(--font-heading)", fontSize: 32, fontWeight: 700, color, lineHeight: 1 }}>{score}%</span>
        <span style={{ fontSize: 11, color: "var(--color-text-subtle)", marginTop: 4, fontWeight: 500 }}>Skor</span>
      </div>
    </div>
  );
}

function DonutChart() {
  const size = 120, stroke = 16;
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const disabilityPct = 3;
  const offset = circ - (disabilityPct / 100) * circ;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-border)" strokeWidth={stroke} />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-primary)" strokeWidth={stroke}
            strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-warning)" strokeWidth={2}
            strokeDasharray={`${circ * 0.01} ${circ * 0.99}`} strokeDashoffset={0} opacity={0.7} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: "var(--font-heading)", fontSize: 18, fontWeight: 700, color: "var(--color-primary)" }}>3%</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 14, marginTop: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--color-primary)" }} />
          <span style={{ fontSize: 11, color: "var(--color-text-muted)", fontWeight: 500 }}>Disabilitas (3%)</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--color-border)" }} />
          <span style={{ fontSize: 11, color: "var(--color-text-muted)", fontWeight: 500 }}>Non-Dis. (97%)</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 8 }}>
        <div style={{ width: 20, height: 2, background: "var(--color-warning)", borderRadius: 999, opacity: 0.8 }} />
        <span style={{ fontSize: 11, color: "var(--color-warning)", fontWeight: 600 }}>Target 1%</span>
      </div>
    </div>
  );
}

function ProgressBar({ pct }: { pct: number }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth(pct), 100); return () => clearTimeout(t); }, [pct]);
  return (
    <div style={{ height: 10, borderRadius: "var(--radius-full)", background: "var(--color-border)", overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${width}%`, background: "var(--color-primary)", borderRadius: "var(--radius-full)", transition: "width 1s cubic-bezier(0.4,0,0.2,1)" }} />
    </div>
  );
}

const card: React.CSSProperties = {
  background: "var(--color-surface)", borderRadius: 16,
  border: "1px solid var(--color-border)",
  boxShadow: "var(--shadow-sm)",
};

const SECTION_LABEL: React.CSSProperties = {
  fontSize: 11, fontWeight: 700, color: "var(--color-text-subtle)", letterSpacing: "0.1em",
  textTransform: "uppercase", marginBottom: 20,
};

export function ComplianceTracker() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const scoreColor = COMPLIANCE_SCORE >= 80 ? "var(--color-success)" : COMPLIANCE_SCORE >= 50 ? "var(--color-warning)" : "var(--color-danger)";
  const statusLabel = COMPLIANCE_SCORE >= 80 ? "Patuh" : COMPLIANCE_SCORE >= 50 ? "Perlu Perhatian" : "Tidak Patuh";

  const formatRp = (v: number) => `Rp ${v.toLocaleString("id-ID")}`;
  const p = isMobile ? "20px 16px" : "32px 32px";

  return (
    <div style={{ padding: p, background: "var(--color-bg)", minHeight: "100vh", fontFamily: "var(--font-body)" }}>

      {/* ── HEADER ── */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--color-text-subtle)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
          Dasbor Kepatuhan
        </div>
        <h1 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: isMobile ? 24 : 32, color: "var(--color-text)", margin: "0 0 8px", letterSpacing: "-0.5px", lineHeight: 1.1 }}>
          Kepatuhan UU No. 8/2016
        </h1>
        <p style={{ fontSize: 14, color: "var(--color-text-muted)", margin: 0, lineHeight: 1.65 }}>
          Pantau status pemenuhan kuota disabilitas dan standar upah perusahaan Anda.
        </p>
      </div>

      {/* ── SECTION 1: COMPLIANCE SCORE HERO ── */}
      <div style={{ ...card, padding: isMobile ? 20 : 32, marginBottom: 16 }}>
        <div style={{ display: "flex", gap: isMobile ? 20 : 48, alignItems: isMobile ? "center" : "stretch", flexDirection: isMobile ? "column" : "row" }}>
          {/* Score + info */}
          <div style={{ flex: 3, display: "flex", gap: isMobile ? 16 : 32, alignItems: "center" }}>
            <ScoreArc score={COMPLIANCE_SCORE} />
            <div>
              <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: isMobile ? 16 : 22, color: "var(--color-text)", margin: "0 0 8px", letterSpacing: "-0.3px" }}>
                Status Kepatuhan Perusahaan
              </h2>
              {!isMobile && (
                <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.7, margin: "0 0 16px", maxWidth: 400 }}>
                  Skor dihitung berdasarkan pemenuhan kuota disabilitas (UU No. 8/2016) dan kepatuhan upah UMP/UMK 2026.
                </p>
              )}
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                padding: "5px 12px", borderRadius: "var(--radius-full)", fontSize: 13, fontWeight: 700,
                background: COMPLIANCE_SCORE >= 80 ? "#dcfce7" : COMPLIANCE_SCORE >= 50 ? "#fef3c7" : "#fee2e2",
                color: scoreColor,
                border: `1px solid ${COMPLIANCE_SCORE >= 80 ? "#bbf7d0" : COMPLIANCE_SCORE >= 50 ? "#fde68a" : "#fecaca"}`,
              }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: scoreColor, display: "inline-block" }} />
                {statusLabel}
              </span>
            </div>
          </div>

          {/* Stats */}
          <div style={{ flex: 2, display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Total Karyawan", value: "312", unit: "orang", color: "var(--color-text)" },
              { label: "Karyawan Disabilitas", value: "9", unit: "orang", color: "var(--color-primary)" },
              { label: "Kewajiban Kuota (1%)", value: "4", unit: "orang wajib", color: "var(--color-warning)" },
            ].map(stat => (
              <div key={stat.label} style={{ background: "var(--color-surface-raised)", borderRadius: "var(--radius-md)", padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12, color: "var(--color-text-muted)", fontWeight: 500 }}>{stat.label}</span>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 20, color: stat.color }}>{stat.value}</span>
                  <span style={{ fontSize: 11, color: "var(--color-text-subtle)" }}>{stat.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── SECTION 2: KUOTA DISABILITAS ── */}
      <div style={{ ...card, padding: isMobile ? 20 : 32, marginBottom: 16 }}>
        <div style={SECTION_LABEL}>Pemenuhan Kuota Disabilitas</div>

        <div style={{ display: "flex", gap: isMobile ? 0 : 48, alignItems: "flex-start", flexDirection: isMobile ? "column" : "row" }}>
          <div style={{ flex: 1, width: "100%" }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "var(--color-text)", marginBottom: 14 }}>Progress Kuota Saat Ini</div>
            <ProgressBar pct={60} />
            <div style={{ marginTop: 10, marginBottom: 4 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text)" }}>3 dari 5 posisi wajib terpenuhi</span>
            </div>
            <div style={{ fontSize: 13, color: "var(--color-warning)", fontWeight: 600, marginBottom: 10 }}>Perlu 2 rekrutmen disabilitas lagi</div>
            <div style={{ fontSize: 12, color: "var(--color-text-subtle)", lineHeight: 1.6 }}>
              Kewajiban 1% berdasarkan UU No. 8/2016 Pasal 53 untuk perusahaan swasta
            </div>
          </div>

          {!isMobile && (
            <div style={{ flexShrink: 0 }}>
              <DonutChart />
            </div>
          )}
        </div>

        {/* Alert */}
        <div style={{ marginTop: 20, padding: "12px 16px", borderRadius: "var(--radius-md)", background: "#fef3c7", border: "1px solid #fde68a", display: "flex", alignItems: isMobile ? "flex-start" : "center", gap: 12, flexDirection: isMobile ? "column" : "row" }}>
          <AlertTriangle size={20} color="var(--color-warning)" strokeWidth={1.5} style={{ flexShrink: 0 }} />
          <span style={{ flex: 1, fontSize: 13, color: "#92400e", lineHeight: 1.6 }}>
            Perusahaan Anda masih membutuhkan <strong>2 rekrutmen disabilitas</strong> untuk memenuhi kewajiban hukum.
          </span>
          <button onClick={() => navigate("/perusahaan/post-job")} style={{
            flexShrink: 0, padding: "8px 16px", borderRadius: "var(--radius-full)", border: "none",
            background: "var(--color-warning)", color: "white", fontSize: 13, fontWeight: 600,
            cursor: "pointer", fontFamily: "var(--font-body)", whiteSpace: "nowrap",
          }}>
            Buka Lowongan Baru
          </button>
        </div>
      </div>

      {/* ── SECTION 3: WAGE COMPLIANCE TABLE ── */}
      <div style={{ ...card, padding: isMobile ? 20 : 32, marginBottom: 16 }}>
        <div style={SECTION_LABEL}>Kepatuhan Upah per Lowongan</div>
        <div style={{ fontSize: 13, color: "var(--color-text-muted)", marginBottom: 16 }}>
          Status validasi gaji seluruh lowongan aktif terhadap UMP/UMK 2026
        </div>

        <div style={{ overflowX: "auto" }}>
          <div style={{ minWidth: isMobile ? 560 : "auto" }}>
            {/* Header row */}
            <div style={{ display: "flex", alignItems: "center", background: "var(--color-surface-raised)", borderRadius: "var(--radius-sm)", padding: "10px 16px", marginBottom: 4, gap: 0 }}>
              {["Posisi", "Lokasi", "Gaji", "UMK", "Selisih", "Status"].map((col, i) => (
                <div key={col} style={{ flex: i === 0 ? 2 : 1, fontSize: 11, fontWeight: 700, color: "var(--color-text-subtle)", letterSpacing: "0.05em", textTransform: "uppercase", textAlign: i > 1 ? "right" : "left" }}>
                  {col}
                </div>
              ))}
            </div>

            {JOBS_DATA.map((job, idx) => {
              const diff = job.offered - job.umk;
              const isLayak = diff >= 0;
              return (
                <div key={idx} style={{ display: "flex", alignItems: "center", padding: "12px 16px", borderBottom: idx < JOBS_DATA.length - 1 ? "1px solid var(--color-border)" : "none", gap: 0 }}>
                  <div style={{ flex: 2 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)" }}>{job.title}</div>
                    <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: "var(--radius-full)", background: "var(--color-primary-light)", color: "var(--color-primary)", marginTop: 3, display: "inline-block", fontWeight: 500 }}>{job.disability}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: "var(--color-text)", fontWeight: 500 }}>{job.city}</div>
                  </div>
                  <div style={{ flex: 1, textAlign: "right", fontSize: 12, fontWeight: 600, color: "var(--color-primary)" }}>{formatRp(job.offered)}</div>
                  <div style={{ flex: 1, textAlign: "right", fontSize: 12, color: "var(--color-text-muted)" }}>{formatRp(job.umk)}</div>
                  <div style={{ flex: 1, textAlign: "right", fontSize: 12, fontWeight: 700, color: isLayak ? "var(--color-success)" : "var(--color-danger)" }}>
                    {isLayak ? "+" : "-"}{formatRp(Math.abs(diff))}
                  </div>
                  <div style={{ flex: 1, textAlign: "right" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px",
                      borderRadius: "var(--radius-full)", fontSize: 11, fontWeight: 700,
                      background: isLayak ? "#dcfce7" : "#fee2e2",
                      color: isLayak ? "var(--color-success)" : "var(--color-danger)",
                      border: `1px solid ${isLayak ? "#bbf7d0" : "#fecaca"}`,
                    }}>
                      {isLayak ? <CheckCircle2 size={11} strokeWidth={2.5} /> : <XCircle size={11} strokeWidth={2.5} />}
                      {isLayak ? "LAYAK" : "TIDAK"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <div style={{ display: "flex", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", flexDirection: isMobile ? "column" : "row", gap: 10, marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--color-border)" }}>
          <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
            <strong style={{ color: "var(--color-success)" }}>2 lowongan LAYAK</strong> · <strong style={{ color: "var(--color-danger)" }}>1 lowongan TIDAK LAYAK</strong>
          </span>
          <button style={{ background: "none", border: "none", color: "var(--color-danger)", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)", padding: 0 }}>
            Perbaiki Lowongan Bermasalah →
          </button>
        </div>
      </div>

      {/* ── SECTION 4: TIMELINE ── */}
      <div style={{ ...card, padding: isMobile ? 20 : 32, marginBottom: 16 }}>
        <div style={SECTION_LABEL}>Riwayat Kepatuhan</div>

        <div style={{ position: "relative", paddingLeft: 28 }}>
          <div style={{ position: "absolute", left: 7, top: 8, bottom: 8, width: 2, background: "var(--color-border)", borderRadius: 999 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {TIMELINE.map((item, idx) => {
              const dotColor = item.type === "success" ? "var(--color-success)" : item.type === "warning" ? "var(--color-warning)" : item.type === "teal" ? "var(--color-primary)" : "var(--color-border-strong)";
              return (
                <div key={idx} style={{ display: "flex", gap: 16, alignItems: "flex-start", position: "relative" }}>
                  <div style={{ position: "absolute", left: -25, top: 3, width: 14, height: 14, borderRadius: "50%", background: dotColor, border: "2.5px solid var(--color-surface)", boxShadow: `0 0 0 2px ${dotColor}`, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, color: "var(--color-text-subtle)", fontWeight: 600, marginBottom: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 13, color: "var(--color-text)", lineHeight: 1.6, fontWeight: 500 }}>{item.text}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── SECTION 5: RECOMMENDATIONS ── */}
      <div style={{ background: "var(--color-surface-raised)", borderRadius: "var(--radius-lg)", padding: isMobile ? "24px 0 0" : "32px", marginBottom: 8 }}>
        <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: isMobile ? 22 : 26, color: "var(--color-text)", textAlign: "center", margin: "0 0 24px", letterSpacing: "-0.3px" }}>
          Langkah Selanjutnya
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr", gap: 12 }}>
          {/* Card 1 */}
          <div style={{ ...card, padding: 24, transition: "box-shadow 0.2s, transform 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = "var(--shadow-md)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "var(--shadow-sm)"; e.currentTarget.style.transform = ""; }}>
            <div style={{ width: 48, height: 48, borderRadius: "var(--radius-md)", background: "var(--color-primary-light)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <Users size={24} color="var(--color-primary)" strokeWidth={1.5} />
            </div>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 15, fontWeight: 600, color: "var(--color-text)", margin: "0 0 8px", letterSpacing: "-0.2px" }}>Penuhi Kuota Segera</h3>
            <p style={{ fontSize: 13, color: "var(--color-text-muted)", lineHeight: 1.7, margin: "0 0 16px" }}>
              Buka 2 lowongan inklusif untuk memenuhi kewajiban 1% dan hindari risiko sanksi hukum.
            </p>
            <button onClick={() => navigate("/perusahaan/post-job")} style={{
              width: "100%", padding: "10px", borderRadius: "var(--radius-full)", border: "none",
              background: "var(--color-primary)", color: "white", fontSize: 13, fontWeight: 500,
              cursor: "pointer", fontFamily: "var(--font-body)", transition: "background 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--color-primary-dark)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "var(--color-primary)"; }}
            >
              Buka Lowongan
            </button>
          </div>

          {/* Card 2 */}
          <div style={{ ...card, padding: 24, transition: "box-shadow 0.2s, transform 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = "var(--shadow-md)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "var(--shadow-sm)"; e.currentTarget.style.transform = ""; }}>
            <div style={{ width: 48, height: 48, borderRadius: "var(--radius-md)", background: "#fef3c7", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="var(--color-warning)" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="12 8 12 16" />
                <polyline points="8 12 12 8 16 12" />
              </svg>
            </div>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 15, fontWeight: 600, color: "var(--color-text)", margin: "0 0 8px", letterSpacing: "-0.2px" }}>Koreksi 1 Lowongan Bermasalah</h3>
            <p style={{ fontSize: 13, color: "var(--color-text-muted)", lineHeight: 1.7, margin: "0 0 16px" }}>
              Lowongan 'Admin' menawarkan upah di bawah UMK Jakarta 2026. Perbarui segera.
            </p>
            <button style={{
              width: "100%", padding: "10px", borderRadius: "var(--radius-full)", border: "none",
              background: "var(--color-warning)", color: "white", fontSize: 13, fontWeight: 500,
              cursor: "pointer", fontFamily: "var(--font-body)",
            }}>
              Koreksi Sekarang
            </button>
          </div>

          {/* Card 3 */}
          <div style={{ ...card, padding: 24, transition: "box-shadow 0.2s, transform 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = "var(--shadow-md)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "var(--shadow-sm)"; e.currentTarget.style.transform = ""; }}>
            <div style={{ width: 48, height: 48, borderRadius: "var(--radius-md)", background: "var(--color-surface-raised)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <Download size={24} color="var(--color-text-muted)" strokeWidth={1.5} />
            </div>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 15, fontWeight: 600, color: "var(--color-text)", margin: "0 0 8px", letterSpacing: "-0.2px" }}>Unduh Laporan Kepatuhan</h3>
            <p style={{ fontSize: 13, color: "var(--color-text-muted)", lineHeight: 1.7, margin: "0 0 16px" }}>
              Generate laporan PDF bulanan untuk keperluan audit internal atau pelaporan ke Disnaker.
            </p>
            <button style={{
              width: "100%", padding: "10px", borderRadius: "var(--radius-full)",
              border: "1.5px solid var(--color-border)",
              background: "var(--color-surface)", color: "var(--color-text)", fontSize: 13, fontWeight: 500,
              cursor: "pointer", fontFamily: "var(--font-body)", display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
            }}>
              <Download size={14} strokeWidth={2} /> Unduh PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
