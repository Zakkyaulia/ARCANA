import React, { useState } from "react";
import { useNavigate } from "react-router";
import { X, Info, Accessibility, ArrowUp, Droplets, Monitor, Bell, Car, CheckCircle2 } from "lucide-react";
import { createJob } from "../../lib/api";
import { useAuth } from "../context/AuthContext";

const DIVIDER = <div style={{ height: 1, background: "var(--color-border)", margin: "24px 0" }} />;

const UMK_MAP: Record<string, { label: string; value: number }> = {
  "Jakarta":    { label: "UMK DKI Jakarta 2026",    value: 5067381 },
  "Bandung":    { label: "UMK Kota Bandung 2026",   value: 4482914 },
  "Surabaya":   { label: "UMK Kota Surabaya 2026",  value: 4908050 },
  "Yogyakarta": { label: "UMK Kota Yogyakarta 2026",value: 3200000 },
  "Medan":      { label: "UMK Kota Medan 2026",     value: 3800000 },
  "Semarang":   { label: "UMK Kota Semarang 2026",  value: 3454827 },
  "Makassar":   { label: "UMK Kota Makassar 2026",  value: 3750000 },
};

const FACILITIES = [
  { id: "ramp",   icon: Accessibility, label: "Ramp Tersedia" },
  { id: "lift",   icon: ArrowUp,       label: "Lift Aksesibel" },
  { id: "toilet", icon: Droplets,      label: "Toilet Disabilitas" },
  { id: "screen", icon: Monitor,       label: "Screen Reader di Komputer" },
  { id: "bell",   icon: Bell,          label: "Sistem Visual Alert" },
  { id: "car",    icon: Car,           label: "Parkir Disabilitas" },
];

export function CompanyPostJob() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [checked, setChecked] = useState<string[]>([]);
  const [location, setLocation] = useState("Jakarta");
  const [focused, setFocused] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({ title: "", description: "", offeredSalary: "" });

  const umk = UMK_MAP[location];

  const inputStyle = (name: string): React.CSSProperties => ({
    width: "100%", padding: "10px 14px", borderRadius: "var(--radius-sm)", fontSize: 14,
    border: `1.5px solid ${focused === name ? "var(--color-primary)" : "var(--color-border)"}`,
    outline: focused === name ? `3px solid var(--color-primary-light)` : "none",
    outlineOffset: "0",
    background: focused === name ? "var(--color-surface)" : "var(--color-surface-raised)",
    boxSizing: "border-box" as const,
    fontFamily: "var(--font-body)", color: "var(--color-text)",
    transition: "border-color 0.15s, background 0.15s",
  });

  const selectStyle = (name: string): React.CSSProperties => ({
    ...inputStyle(name), appearance: "none" as const,
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", paddingRight: 38,
  });

  const addSkill = () => {
    const t = skillInput.trim();
    if (t && !skills.includes(t)) setSkills(s => [...s, t]);
    setSkillInput("");
  };

  const handleSubmit = async () => {
    if (!form.title.trim()) { setError("Judul lowongan wajib diisi"); return; }
    if (!form.offeredSalary) { setError("Gaji yang ditawarkan wajib diisi"); return; }
    setError(null);
    setSaving(true);
    try {
      await createJob({
        title: form.title,
        description: form.description,
        requiredSkills: skills,
        offeredSalary: form.offeredSalary,
        location,
        officeConditions: checked,
      });
      setSaved(true);
      setTimeout(() => navigate("/perusahaan/kandidat"), 1500);
    } catch (err: any) {
      setError(err.message || "Gagal membuat lowongan");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ padding: "32px" }}>
      <h1 style={{ fontFamily: "var(--font-heading)", fontSize: 26, fontWeight: 700, color: "var(--color-text)", marginBottom: 4 }}>Posting Lowongan</h1>
      <p style={{ color: "var(--color-text-muted)", fontSize: 14, marginBottom: 24 }}>Isi detail lowongan. AI kami akan otomatis mencocokkan kandidat terbaik.</p>

      <div style={{ background: "var(--color-surface)", borderRadius: "var(--radius-lg)", padding: 24, boxShadow: "var(--shadow-sm)", border: "1px solid var(--color-border)" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--color-text-subtle)", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 16 }}>Detail Lowongan</div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--color-text)", marginBottom: 6 }}>Job Title</label>
          <input type="text" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            onFocus={() => setFocused("title")} onBlur={() => setFocused(null)}
            placeholder="Contoh: Staf Administrasi" style={inputStyle("title")} />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--color-text)", marginBottom: 6 }}>Deskripsi Pekerjaan</label>
          <textarea rows={5} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            onFocus={() => setFocused("desc")} onBlur={() => setFocused(null)}
            placeholder="Jelaskan tanggung jawab, lingkungan kerja, dan ekspektasi dari kandidat..."
            style={{ ...inputStyle("desc"), resize: "vertical", lineHeight: 1.65, fontFamily: "var(--font-body)" }} />
        </div>

        {/* Skill input */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--color-text)", marginBottom: 6 }}>Skill yang Dibutuhkan</label>
          <div onClick={() => document.getElementById("company-skill")?.focus()} style={{
            display: "flex", flexWrap: "wrap", gap: 8, padding: "10px 12px",
            borderRadius: "var(--radius-sm)", minHeight: 52,
            border: `1.5px solid ${focused === "skill" ? "var(--color-primary)" : "var(--color-border)"}`,
            outline: focused === "skill" ? `3px solid var(--color-primary-light)` : "none",
            background: focused === "skill" ? "var(--color-surface)" : "var(--color-surface-raised)", cursor: "text", transition: "border-color 0.15s, background 0.15s",
          }}>
            {skills.map(s => (
              <span key={s} style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: "var(--radius-full)", background: "var(--color-primary-light)", color: "var(--color-primary)", fontSize: 13, fontWeight: 600 }}>
                {s}<X size={12} strokeWidth={2.5} style={{ cursor: "pointer" }} onClick={e => { e.stopPropagation(); setSkills(p => p.filter(x => x !== s)); }} />
              </span>
            ))}
            <input id="company-skill" value={skillInput} onChange={e => setSkillInput(e.target.value)}
              onFocus={() => setFocused("skill")} onBlur={() => { setFocused(null); if (skillInput.trim()) addSkill(); }}
              onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }}
              placeholder={skills.length === 0 ? "Ketik skill lalu tekan Enter..." : ""}
              style={{ border: "none", outline: "none", fontSize: 14, minWidth: 140, flex: 1, fontFamily: "var(--font-body)", background: "transparent", color: "var(--color-text)" }} />
          </div>
          <div style={{ fontSize: 12, color: "var(--color-text-subtle)", marginTop: 6 }}>Tekan Enter setelah mengetik setiap skill</div>
        </div>

        {/* Salary + Location */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--color-text)", marginBottom: 6 }}>Gaji Ditawarkan</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: "var(--color-primary)", fontWeight: 700, pointerEvents: "none" }}>Rp</span>
              <input type="text" value={form.offeredSalary} onChange={e => setForm(f => ({ ...f, offeredSalary: e.target.value }))}
                onFocus={() => setFocused("salary")} onBlur={() => setFocused(null)}
                placeholder="5.000.000" style={{ ...inputStyle("salary"), paddingLeft: 42 }} />
            </div>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--color-text)", marginBottom: 6 }}>Lokasi Perusahaan</label>
            <select value={location} onChange={e => setLocation(e.target.value)}
              onFocus={() => setFocused("loc")} onBlur={() => setFocused(null)} style={selectStyle("loc")}>
              {Object.keys(UMK_MAP).map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
        </div>

        {/* UMK info chip */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", borderRadius: "var(--radius-md)", background: "var(--color-primary-light)", border: "1px solid rgba(18,116,122,0.2)", marginTop: 12 }}>
          <Info size={15} color="var(--color-primary)" strokeWidth={1.5} />
          <span style={{ fontSize: 13, color: "var(--color-primary)", fontWeight: 600 }}>
            {umk.label}: Rp {umk.value.toLocaleString("id-ID")}
          </span>
        </div>

        {DIVIDER}

        {/* Facilities */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--color-text-subtle)", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 6 }}>Kondisi Fisik Kantor</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "var(--color-text)", marginBottom: 16 }}>Fasilitas Aksesibilitas yang Tersedia</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {FACILITIES.map(({ id, icon: Icon, label }) => {
              const active = checked.includes(id);
              return (
                <div key={id} onClick={() => setChecked(p => p.includes(id) ? p.filter(c => c !== id) : [...p, id])}
                  style={{
                    position: "relative", padding: "16px", borderRadius: "var(--radius-md)",
                    border: `${active ? "2px" : "1.5px"} solid ${active ? "var(--color-primary)" : "var(--color-border)"}`,
                    background: active ? "var(--color-primary-light)" : "var(--color-surface)",
                    cursor: "pointer", textAlign: "center", transition: "all 0.15s",
                    boxShadow: active ? `0 0 0 3px var(--color-primary-light)` : "none",
                  }}>
                  {active && <div style={{ position: "absolute", top: 8, right: 8, width: 18, height: 18, borderRadius: "var(--radius-full)", background: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ color: "white", fontSize: 10, fontWeight: 700 }}>✓</span>
                  </div>}
                  <div style={{ marginBottom: 8 }}><Icon size={22} color={active ? "var(--color-primary)" : "var(--color-text-subtle)"} strokeWidth={1.5} /></div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: active ? "var(--color-primary)" : "var(--color-text-muted)" }}>{label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {error && <div style={{ marginTop: 20, padding: "10px 14px", borderRadius: "var(--radius-sm)", background: "#fee2e2", color: "var(--color-danger)", fontSize: 13, border: "1px solid #fecaca" }}>{error}</div>}

        <div style={{ marginTop: 24 }}>
          <button onClick={handleSubmit} disabled={saving || saved} style={{
            width: "100%", padding: "12px 20px", borderRadius: "var(--radius-md)", border: "none",
            background: saved ? "var(--color-success)" : "var(--color-primary)",
            color: "white", fontSize: 14, fontWeight: 500,
            cursor: saving ? "not-allowed" : "pointer", fontFamily: "var(--font-body)",
            boxShadow: "var(--shadow-md)",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "background 0.15s",
          }}>
            {saved ? (<><CheckCircle2 size={18} strokeWidth={1.5} /> Lowongan Berhasil Diposting!</>) : saving ? "Memposting..." : "Posting & Mulai Matching"}
          </button>
        </div>
      </div>
    </div>
  );
}
