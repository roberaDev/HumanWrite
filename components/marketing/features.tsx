"use client";

const features = [
  {
    icon: "🛡️",
    title: "Bypass AI Detectors",
    description: "Passes GPTZero, Turnitin, Originality.ai, Copyleaks, Winston AI, and more with 99% accuracy.",
    color: "#6366f1",
  },
  {
    icon: "🎭",
    title: "4 Humanization Modes",
    description: "Standard, Creative, Formal, and Casual — each tuned to a specific tone and writing style.",
    color: "#7c3aed",
  },
  {
    icon: "⚡",
    title: "Real-time Streaming",
    description: "Watch your text transform word by word in real time. No waiting, no page reloads.",
    color: "#06b6d4",
  },
  {
    icon: "📊",
    title: "AI Detection Score",
    description: "See your AI probability score before and after humanization with our built-in detection meter.",
    color: "#f59e0b",
  },
  {
    icon: "📁",
    title: "Full History & Export",
    description: "Every humanization is saved. Search, re-open, copy, or delete past results anytime.",
    color: "#10b981",
  },
  {
    icon: "🔌",
    title: "API Access",
    description: "Integrate HumanWrite into your own tools and workflows with our clean REST API.",
    color: "#a855f7",
  },
];

export function Features() {
  return (
    <section
      id="features"
      style={{
        padding: "6rem 1.5rem",
        background: "rgba(255,255,255,0.01)",
        borderTop: "1px solid var(--color-border)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              borderRadius: "var(--radius-full)",
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.25)",
              fontSize: "0.8rem",
              fontWeight: 700,
              color: "var(--color-primary-hover)",
              marginBottom: "1.25rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Features
          </div>
          <h2 style={{ marginBottom: "1rem" }}>
            Everything you need to{" "}
            <span
              style={{
                background: "var(--gradient-accent)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              write like a human
            </span>
          </h2>
          <p style={{ color: "var(--color-text-muted)", fontSize: "1.1rem", maxWidth: "500px", margin: "0 auto" }}>
            Built for students, writers, marketers, and agencies who need content that passes every test.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              style={{
                padding: "1.75rem",
                borderRadius: "var(--radius-lg)",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--color-border)",
                transition: "all 0.3s ease",
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(255,255,255,0.04)";
                el.style.borderColor = `${feature.color}44`;
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(255,255,255,0.02)";
                el.style.borderColor = "var(--color-border)";
                el.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "var(--radius-md)",
                  background: `${feature.color}15`,
                  border: `1px solid ${feature.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  flexShrink: 0,
                }}
              >
                {feature.icon}
              </div>
              <div>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    marginBottom: "0.4rem",
                    color: "var(--color-text)",
                    fontSize: "1.05rem",
                  }}
                >
                  {feature.title}
                </h4>
                <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
