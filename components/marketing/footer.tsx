"use client";

import Link from "next/link";

export function Footer() {
  const links = {
    Product: ["Features", "Pricing", "How It Works", "Changelog"],
    Company: ["About", "Blog", "Careers", "Press"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
    Support: ["Help Center", "Contact Us", "Status", "API Docs"],
  };

  return (
    <footer
      style={{
        borderTop: "1px solid var(--color-border)",
        padding: "4rem 1.5rem 2rem",
        background: "rgba(0,0,0,0.3)",
      }}
    >
      {/* CTA Banner */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto 4rem",
          padding: "3rem 2rem",
          borderRadius: "var(--radius-xl)",
          background: "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(124,58,237,0.1) 100%)",
          border: "1px solid rgba(99,102,241,0.25)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: "400px",
            height: "200px",
            background: "radial-gradient(ellipse, rgba(99,102,241,0.2) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontWeight: 800,
            marginBottom: "1rem",
            position: "relative",
          }}
        >
          Ready to write like a human?
        </h2>
        <p
          style={{
            color: "var(--color-text-muted)",
            marginBottom: "2rem",
            fontSize: "1.05rem",
            position: "relative",
          }}
        >
          Join 10,000+ writers, students, and marketers who trust HumanWrite.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
          <Link href="/sign-up" className="btn btn-primary" style={{ fontSize: "1rem", padding: "14px 32px" }}>
            Start for Free →
          </Link>
          <Link href="#pricing" className="btn btn-secondary" style={{ fontSize: "1rem", padding: "14px 32px" }}>
            View Pricing
          </Link>
        </div>
      </div>

      {/* Footer grid */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
          gap: "3rem",
        }}
      >
        {/* Brand column */}
        <div>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", marginBottom: "1rem" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                background: "var(--gradient-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
              }}
            >
              ✍️
            </div>
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 800,
                fontSize: "1.1rem",
                background: "var(--gradient-primary)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              HumanWrite
            </span>
          </Link>
          <p style={{ color: "var(--color-text-subtle)", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: "220px" }}>
            The AI text humanizer that makes your writing sound real, natural, and undetectable.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem" }}>
            {["𝕏", "in", "▶"].map((icon) => (
              <div
                key={icon}
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid var(--color-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.875rem",
                  color: "var(--color-text-muted)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(99,102,241,0.15)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.3)";
                  (e.currentTarget as HTMLElement).style.color = "var(--color-text)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)";
                  (e.currentTarget as HTMLElement).style.color = "var(--color-text-muted)";
                }}
              >
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(links).map(([category, items]) => (
          <div key={category}>
            <div
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "0.8rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--color-text-muted)",
                marginBottom: "1rem",
              }}
            >
              {category}
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {items.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    style={{
                      color: "var(--color-text-subtle)",
                      fontSize: "0.875rem",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--color-text)")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--color-text-subtle)")}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "3rem auto 0",
          paddingTop: "1.5rem",
          borderTop: "1px solid var(--color-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <p style={{ color: "var(--color-text-subtle)", fontSize: "0.8rem" }}>
          © 2026 HumanWrite. All rights reserved.
        </p>
        <p style={{ color: "var(--color-text-subtle)", fontSize: "0.8rem" }}>
          Built with ❤️ for writers everywhere
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div:nth-child(2) {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
