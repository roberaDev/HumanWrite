export default function HumanizeLoading() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      {/* Header skeleton */}
      <div style={{ height: "64px", borderBottom: "1px solid var(--color-border)", background: "rgba(255,255,255,0.01)", display: "flex", alignItems: "center", padding: "0 1.5rem", gap: "1rem" }}>
        <div style={{ width: "120px", height: "20px", borderRadius: "6px", background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s ease-in-out infinite" }} />
        <div style={{ flex: 1 }} />
        <div style={{ width: "80px", height: "28px", borderRadius: "99px", background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s ease-in-out infinite" }} />
        <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s ease-in-out infinite" }} />
      </div>

      <main style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Split editor skeleton */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", height: "70vh" }}>
          {[1, 2].map((i) => (
            <div key={i} style={{ borderRadius: "16px", border: "1px solid var(--color-border)", background: "rgba(255,255,255,0.02)", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ width: "100px", height: "18px", borderRadius: "6px", background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s ease-in-out infinite" }} />
              <div style={{ flex: 1, borderRadius: "10px", background: "rgba(255,255,255,0.03)", animation: "pulse 1.5s ease-in-out infinite" }} />
              <div style={{ width: "140px", height: "40px", borderRadius: "10px", background: "rgba(99,102,241,0.15)", animation: "pulse 1.5s ease-in-out infinite" }} />
            </div>
          ))}
        </div>
        <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }`}</style>
      </main>
    </div>
  );
}
