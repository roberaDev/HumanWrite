export default function DashboardLoading() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      {/* Header skeleton */}
      <div style={{ height: "64px", borderBottom: "1px solid var(--color-border)", background: "rgba(255,255,255,0.01)", display: "flex", alignItems: "center", padding: "0 1.5rem", gap: "1rem" }}>
        <div style={{ width: "120px", height: "20px", borderRadius: "6px", background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s ease-in-out infinite" }} />
        <div style={{ flex: 1 }} />
        <div style={{ width: "80px", height: "28px", borderRadius: "99px", background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s ease-in-out infinite" }} />
        <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s ease-in-out infinite" }} />
      </div>

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Title skeleton */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div style={{ width: "260px", height: "32px", borderRadius: "8px", background: "rgba(255,255,255,0.06)", marginBottom: "0.5rem", animation: "pulse 1.5s ease-in-out infinite" }} />
          <div style={{ width: "200px", height: "16px", borderRadius: "6px", background: "rgba(255,255,255,0.04)", animation: "pulse 1.5s ease-in-out infinite" }} />
        </div>

        {/* Stats cards skeleton */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={{ padding: "1.5rem", borderRadius: "16px", border: "1px solid var(--color-border)", background: "rgba(255,255,255,0.02)" }}>
              <div style={{ width: "80px", height: "14px", borderRadius: "6px", background: "rgba(255,255,255,0.06)", marginBottom: "0.75rem", animation: "pulse 1.5s ease-in-out infinite" }} />
              <div style={{ width: "60px", height: "28px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", animation: "pulse 1.5s ease-in-out infinite" }} />
            </div>
          ))}
        </div>

        {/* Credit bar skeleton */}
        <div style={{ padding: "1.25rem 1.5rem", borderRadius: "16px", border: "1px solid var(--color-border)", background: "rgba(255,255,255,0.02)", marginBottom: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
            <div style={{ width: "120px", height: "14px", borderRadius: "6px", background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s ease-in-out infinite" }} />
            <div style={{ width: "80px", height: "14px", borderRadius: "6px", background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s ease-in-out infinite" }} />
          </div>
          <div style={{ height: "8px", borderRadius: "99px", background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s ease-in-out infinite" }} />
        </div>

        <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }`}</style>
      </main>
    </div>
  );
}
