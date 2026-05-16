import { Outlet, useNavigate, useLocation } from "react-router";
import { Building2, FilePlus, Users, LogOut, ShieldCheck, Scale, Award } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useIsMobile } from "../hooks/useIsMobile";

const NAV_ITEMS = [
  { label: "Profil Perusahaan", icon: Building2, path: "/perusahaan/profil" },
  { label: "Posting Lowongan", icon: FilePlus, path: "/perusahaan/post-job" },
  { label: "Daftar Kandidat", icon: Users, path: "/perusahaan/kandidat" },
  { label: "Kepatuhan UU", icon: Scale, path: "/perusahaan/compliance" },
  { label: "Badge & Sertifikat", icon: Award, path: "/perusahaan/badge" },
];

const MOBILE_NAV = NAV_ITEMS.slice(0, 5);

export function CompanyLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signOut } = useAuth();
  const isMobile = useIsMobile();

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  const initials = user?.name
    ? user.name.split(" ").map((w: string) => w[0]).join("").slice(0, 2).toUpperCase()
    : "PH";

  if (isMobile) {
    return (
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", fontFamily: "var(--font-body)" }}>
        {/* Mobile top header */}
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 40,
          background: "var(--color-surface)",
          borderBottom: "1px solid var(--color-border)",
          height: 56,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 16px",
          boxShadow: "var(--shadow-xs)",
        }}>
          <div onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <div style={{ width: 28, height: 28, background: "var(--color-primary)", borderRadius: "var(--radius-sm)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ShieldCheck size={15} color="white" strokeWidth={1.5} />
            </div>
            <span style={{ color: "var(--color-primary)", fontSize: 16, fontWeight: 700, fontFamily: "var(--font-heading)" }}>InklusiKerja</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: "var(--radius-full)", background: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontSize: 11, fontWeight: 700 }}>{initials}</span>
            </div>
            <button onClick={handleLogout} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)", fontSize: 13, fontFamily: "var(--font-body)" }}>
              Keluar
            </button>
          </div>
        </div>

        {/* Main content */}
        <div style={{ marginTop: 56, marginBottom: 64, flex: 1, background: "var(--color-bg)", minHeight: "calc(100vh - 120px)" }}>
          <Outlet />
        </div>

        {/* Mobile bottom tab bar */}
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 40,
          background: "var(--color-surface)",
          borderTop: "1px solid var(--color-border)",
          display: "flex", height: 64,
          boxShadow: "0 -1px 4px rgba(0,0,0,0.06)",
        }}>
          {MOBILE_NAV.map(({ label, icon: Icon, path }) => {
            const active = location.pathname === path ||
              (path === "/perusahaan/kandidat" && location.pathname.startsWith("/perusahaan/laporan"));
            const shortLabel = label === "Profil Perusahaan" ? "Profil" :
              label === "Posting Lowongan" ? "Posting" :
              label === "Daftar Kandidat" ? "Kandidat" :
              label === "Kepatuhan UU" ? "Kepatuhan" : "Badge";
            return (
              <div
                key={path}
                onClick={() => navigate(path)}
                style={{
                  flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  gap: 3, cursor: "pointer",
                  borderTop: `2px solid ${active ? "var(--color-primary)" : "transparent"}`,
                  background: active ? "var(--color-primary-light)" : "transparent",
                  padding: "6px 2px 4px",
                  transition: "background 0.15s",
                }}
              >
                <Icon size={18} color={active ? "var(--color-primary)" : "var(--color-text-subtle)"} strokeWidth={1.5} />
                <span style={{ fontSize: 9, fontWeight: active ? 700 : 400, color: active ? "var(--color-primary)" : "var(--color-text-subtle)", lineHeight: 1 }}>
                  {shortLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "var(--font-body)" }}>

      {/* ── SIDEBAR ── */}
      <div style={{
        width: 240, flexShrink: 0,
        background: "var(--color-surface)",
        borderRight: "1px solid var(--color-border)",
        position: "fixed", top: 0, bottom: 0, left: 0, zIndex: 40,
        display: "flex", flexDirection: "column",
        boxShadow: "var(--shadow-xs)",
      }}>
        {/* Logo */}
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid var(--color-border)" }}>
          <div onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer" }}>
            <div style={{ width: 30, height: 30, background: "var(--color-primary)", borderRadius: "var(--radius-sm)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ShieldCheck size={16} color="white" strokeWidth={1.5} />
            </div>
            <span style={{ fontFamily: "var(--font-heading)", color: "var(--color-primary)", fontSize: 18, fontWeight: 700 }}>InklusiKerja</span>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 0" }}>
          {NAV_ITEMS.map(({ label, icon: Icon, path }) => {
            const active = location.pathname === path ||
              (path === "/perusahaan/kandidat" && location.pathname.startsWith("/perusahaan/laporan"));
            return (
              <div
                key={path}
                onClick={() => navigate(path)}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "11px 20px", cursor: "pointer",
                  borderLeft: `2px solid ${active ? "var(--color-primary)" : "transparent"}`,
                  background: active ? "var(--color-primary-light)" : "transparent",
                  transition: "all 0.15s",
                }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "var(--color-surface-raised)"; } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; } }}
              >
                <Icon size={17} color={active ? "var(--color-primary)" : "var(--color-text-muted)"} strokeWidth={1.5} />
                <span style={{ fontSize: 14, fontWeight: active ? 600 : 400, color: active ? "var(--color-primary)" : "var(--color-text-muted)" }}>
                  {label}
                </span>
              </div>
            );
          })}
        </nav>

        {/* Bottom — avatar + logout */}
        <div style={{ borderTop: "1px solid var(--color-border)" }}>
          <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: "var(--radius-full)", background: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ color: "white", fontSize: 12, fontWeight: 700 }}>{initials}</span>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text)", lineHeight: 1.3 }}>{user?.name || "Perusahaan"}</div>
              <div style={{ fontSize: 11, color: "var(--color-text-subtle)", marginTop: 1 }}>Perusahaan</div>
            </div>
          </div>
          <div
            onClick={handleLogout}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "12px 20px", cursor: "pointer",
              borderTop: "1px solid var(--color-border)",
              borderLeft: "2px solid transparent",
              transition: "background 0.15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--color-surface-raised)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
          >
            <LogOut size={17} color="var(--color-text-subtle)" strokeWidth={1.5} />
            <span style={{ fontSize: 14, color: "var(--color-text-subtle)" }}>Keluar</span>
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{ marginLeft: 240, flex: 1, background: "var(--color-bg)", minHeight: "100vh" }}>
        <Outlet />
      </div>
    </div>
  );
}
