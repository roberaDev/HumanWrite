"use client";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Graduate Student, MIT",
    avatar: "SC",
    avatarColor: "#6366f1",
    text: "I was terrified my thesis would get flagged. HumanWrite completely transformed my AI-assisted writing — it now reads exactly like my natural voice. Passed Turnitin with 0% AI detection.",
    stars: 5,
  },
  {
    name: "Marcus Rivera",
    role: "SEO Content Manager",
    avatar: "MR",
    avatarColor: "#7c3aed",
    text: "We publish 50+ articles a week. HumanWrite cut our editing time in half while keeping everything Google-safe. The Agency plan pays for itself in the first day.",
    stars: 5,
  },
  {
    name: "Aisha Patel",
    role: "Freelance Copywriter",
    avatar: "AP",
    avatarColor: "#06b6d4",
    text: "My clients can't tell the difference between my AI-assisted drafts and my fully written pieces anymore. HumanWrite is genuinely the best tool in my stack.",
    stars: 5,
  },
  {
    name: "Tom Whitfield",
    role: "Marketing Director, SaaS Startup",
    avatar: "TW",
    avatarColor: "#10b981",
    text: "We integrated HumanWrite via the API into our content pipeline. Flawless. The output quality is consistently excellent — better than anything we've tried before.",
    stars: 5,
  },
];

export function Testimonials() {
  return (
    <section
      style={{
        padding: "6rem 1.5rem",
        background: "rgba(255,255,255,0.01)",
        borderTop: "1px solid var(--color-border)",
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
              background: "rgba(245,158,11,0.1)",
              border: "1px solid rgba(245,158,11,0.25)",
              fontSize: "0.8rem",
              fontWeight: 700,
              color: "#f59e0b",
              marginBottom: "1.25rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Testimonials
          </div>
          <h2 style={{ marginBottom: "1rem" }}>
            Loved by{" "}
            <span
              style={{
                background: "var(--gradient-primary)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              10,000+ writers
            </span>
          </h2>
          <p style={{ color: "var(--color-text-muted)", fontSize: "1.1rem", maxWidth: "460px", margin: "0 auto" }}>
            From students to agencies — real people, real results.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              style={{
                padding: "1.75rem",
                borderRadius: "var(--radius-xl)",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--color-border)",
                transition: "all 0.3s ease",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(255,255,255,0.04)";
                el.style.transform = "translateY(-3px)";
                el.style.borderColor = "rgba(255,255,255,0.1)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(255,255,255,0.02)";
                el.style.transform = "translateY(0)";
                el.style.borderColor = "var(--color-border)";
              }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: "3px" }}>
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} style={{ color: "#f59e0b", fontSize: "1rem" }}>★</span>
                ))}
              </div>

              {/* Quote */}
              <p
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: 1.7,
                  fontSize: "0.925rem",
                  flex: 1,
                  fontStyle: "italic",
                }}
              >
                "{t.text}"
              </p>

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: `${t.avatarColor}22`,
                    border: `2px solid ${t.avatarColor}44`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.8rem",
                    fontWeight: 800,
                    color: t.avatarColor,
                    fontFamily: "var(--font-heading)",
                    flexShrink: 0,
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      color: "var(--color-text)",
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    {t.name}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--color-text-subtle)" }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
