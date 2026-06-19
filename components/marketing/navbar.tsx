"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        padding: "0 1.5rem",
        background: scrolled
          ? "rgba(10, 10, 20, 0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.06)"
          : "1px solid transparent",
      }}
    >
      <nav
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "var(--gradient-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              boxShadow: "var(--shadow-glow)",
              flexShrink: 0,
            }}
          >
            ✍️
          </div>
          <span
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              fontSize: "1.25rem",
              background: "var(--gradient-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            HumanWrite
          </span>
        </Link>

        {/* Desktop Nav */}
        <div
          className="desktop-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
          }}
        >
          {["Features", "How It Works", "Pricing", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.9rem",
                fontWeight: 500,
                textDecoration: "none",
                transition: "color 0.2s",
                fontFamily: "var(--font-body)",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--color-text)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color =
                  "var(--color-text-muted)")
              }
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div
          className="desktop-nav"
          style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
        >
          <Link
            href="/sign-in"
            style={{
              color: "var(--color-text-muted)",
              fontSize: "0.9rem",
              fontWeight: 500,
              textDecoration: "none",
              padding: "8px 16px",
              borderRadius: "var(--radius-full)",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-text)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-text-muted)";
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="btn btn-primary"
            style={{ padding: "10px 20px", fontSize: "0.875rem" }}
          >
            Get Started Free
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "1px solid var(--color-border)",
            borderRadius: "8px",
            padding: "8px",
            cursor: "pointer",
            color: "var(--color-text)",
            display: "none",
            fontSize: "1.25rem",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            padding: "1rem 0 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
            borderTop: "1px solid var(--color-border)",
            background: "rgba(10,10,20,0.95)",
          }}
        >
          {["Features", "How It Works", "Pricing", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "var(--color-text-muted)",
                fontSize: "1rem",
                padding: "0.5rem 0",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              {item}
            </a>
          ))}
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
            <Link href="/sign-in" className="btn btn-secondary" style={{ flex: 1, textAlign: "center" }}>Sign In</Link>
            <Link href="/sign-up" className="btn btn-primary" style={{ flex: 1, textAlign: "center" }}>Get Started</Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
