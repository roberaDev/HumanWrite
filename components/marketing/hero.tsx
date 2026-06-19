"use client";

import { useState } from "react";
import Link from "next/link";

const DEMO_INPUT = `Artificial intelligence has become an increasingly significant part of our daily lives. The implementation of machine learning algorithms enables computers to process vast amounts of data and generate outputs that are statistically optimized for various objectives. This technological advancement has facilitated numerous applications across multiple domains.`;

const DEMO_OUTPUT = `AI has quietly woven itself into the fabric of our everyday lives. By learning from massive amounts of data, computers can now make smart decisions and generate surprisingly useful results across a huge range of tasks. And honestly? The applications this has unlocked — from healthcare to creative tools — are only just getting started.`;

export function Hero() {
  const [isHumanized, setIsHumanized] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDemo = () => {
    if (loading || isHumanized) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsHumanized(true);
    }, 1800);
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "7rem 1.5rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow orbs */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "500px",
          background:
            "radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "40%",
          right: "-10%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "3rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 18px",
            borderRadius: "var(--radius-full)",
            background: "rgba(99,102,241,0.1)",
            border: "1px solid rgba(99,102,241,0.3)",
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "var(--color-primary-hover)",
            animation: "fadeInUp 0.5s ease forwards",
          }}
        >
          <span>✨</span>
          <span>#1 AI Text Humanizer — Bypass Any AI Detector</span>
        </div>

        {/* Headline */}
        <div
          style={{
            textAlign: "center",
            animation: "fadeInUp 0.6s ease 0.1s both",
          }}
        >
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              marginBottom: "0.25rem",
              color: "var(--color-text)",
            }}
          >
            Turn AI Text Into
          </h1>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              background: "var(--gradient-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Human Writing.
          </h1>
        </div>

        {/* Subheadline */}
        <p
          style={{
            textAlign: "center",
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            color: "var(--color-text-muted)",
            maxWidth: "580px",
            lineHeight: 1.7,
            animation: "fadeInUp 0.6s ease 0.2s both",
          }}
        >
          HumanWrite rewrites AI-generated content to sound natural, authentic,
          and undetectable. Pass every AI detector — instantly.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            justifyContent: "center",
            animation: "fadeInUp 0.6s ease 0.3s both",
          }}
        >
          <Link
            href="/sign-up"
            className="btn btn-primary"
            style={{ fontSize: "1rem", padding: "14px 32px" }}
          >
            Start for Free →
          </Link>
          <a
            href="#how-it-works"
            className="btn btn-secondary"
            style={{ fontSize: "1rem", padding: "14px 32px" }}
          >
            See How It Works
          </a>
        </div>

        {/* Stats Row */}
        <div
          style={{
            display: "flex",
            gap: "2.5rem",
            flexWrap: "wrap",
            justifyContent: "center",
            animation: "fadeInUp 0.6s ease 0.35s both",
          }}
        >
          {[
            { value: "10M+", label: "Words Humanized" },
            { value: "99%", label: "Detection Bypass Rate" },
            { value: "4", label: "Humanization Modes" },
            { value: "<2s", label: "Average Speed" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.75rem",
                  fontWeight: 800,
                  background: "var(--gradient-primary)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--color-text-subtle)", marginTop: "2px" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Live Demo Card */}
        <div
          style={{
            width: "100%",
            maxWidth: "860px",
            borderRadius: "var(--radius-xl)",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid var(--color-border)",
            overflow: "hidden",
            boxShadow: "0 20px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,102,241,0.1)",
            animation: "fadeInUp 0.7s ease 0.4s both",
          }}
        >
          {/* Card Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "1rem 1.5rem",
              borderBottom: "1px solid var(--color-border)",
              background: "rgba(255,255,255,0.02)",
            }}
          >
            <div style={{ display: "flex", gap: "6px" }}>
              {["#ef4444", "#f59e0b", "#10b981"].map((c) => (
                <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
              ))}
            </div>
            <div
              style={{
                fontSize: "0.8rem",
                color: "var(--color-text-muted)",
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
              }}
            >
              ✍️ HumanWrite Live Demo
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                padding: "3px 10px",
                borderRadius: "var(--radius-full)",
                background: isHumanized ? "rgba(16,185,129,0.15)" : "rgba(99,102,241,0.1)",
                color: isHumanized ? "#10b981" : "var(--color-primary-hover)",
                border: isHumanized ? "1px solid rgba(16,185,129,0.3)" : "1px solid rgba(99,102,241,0.3)",
                fontWeight: 600,
                transition: "all 0.3s",
              }}
            >
              {isHumanized ? "✅ Humanized" : "AI Detected"}
            </div>
          </div>

          {/* Two panels */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            {/* Input */}
            <div style={{ padding: "1.5rem", borderRight: "1px solid var(--color-border)" }}>
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#ef4444",
                  marginBottom: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span>🤖</span> AI-Generated Input
              </div>
              <p style={{ fontSize: "0.85rem", lineHeight: 1.7, color: "var(--color-text-muted)" }}>
                {DEMO_INPUT}
              </p>
            </div>

            {/* Output */}
            <div style={{ padding: "1.5rem", position: "relative" }}>
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#10b981",
                  marginBottom: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span>✍️</span> Human Output
              </div>
              {loading ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "4px" }}>
                  {[100, 85, 92, 70, 60].map((w, i) => (
                    <div
                      key={i}
                      style={{
                        height: "12px",
                        width: `${w}%`,
                        borderRadius: "4px",
                        background: "linear-gradient(90deg, rgba(99,102,241,0.2) 25%, rgba(99,102,241,0.4) 50%, rgba(99,102,241,0.2) 75%)",
                        backgroundSize: "200% 100%",
                        animation: `shimmer 1.5s infinite ${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
              ) : isHumanized ? (
                <p style={{ fontSize: "0.85rem", lineHeight: 1.7, color: "var(--color-text)", animation: "fadeIn 0.5s ease" }}>
                  {DEMO_OUTPUT}
                </p>
              ) : (
                <p style={{ fontSize: "0.85rem", lineHeight: 1.7, color: "var(--color-text-subtle)", fontStyle: "italic" }}>
                  Click "Humanize Now" to see the magic happen...
                </p>
              )}
            </div>
          </div>

          {/* Action Bar */}
          <div
            style={{
              padding: "1rem 1.5rem",
              borderTop: "1px solid var(--color-border)",
              background: "rgba(255,255,255,0.02)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "0.75rem",
            }}
          >
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {["Standard", "Creative", "Formal", "Casual"].map((mode, i) => (
                <span
                  key={mode}
                  style={{
                    fontSize: "0.8rem",
                    padding: "4px 12px",
                    borderRadius: "var(--radius-full)",
                    background: i === 0 ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.04)",
                    border: i === 0 ? "1px solid rgba(99,102,241,0.4)" : "1px solid var(--color-border)",
                    color: i === 0 ? "var(--color-primary-hover)" : "var(--color-text-muted)",
                    fontWeight: i === 0 ? 600 : 400,
                    cursor: "pointer",
                  }}
                >
                  {mode}
                </span>
              ))}
            </div>
            <button
              onClick={handleDemo}
              disabled={loading || isHumanized}
              style={{
                padding: "10px 24px",
                borderRadius: "var(--radius-full)",
                background: isHumanized
                  ? "rgba(16,185,129,0.2)"
                  : "var(--gradient-primary)",
                border: "none",
                color: "white",
                fontWeight: 700,
                fontSize: "0.875rem",
                cursor: isHumanized || loading ? "default" : "pointer",
                fontFamily: "var(--font-heading)",
                transition: "all 0.3s",
                boxShadow: isHumanized ? "none" : "var(--shadow-glow)",
                opacity: loading ? 0.8 : 1,
              }}
            >
              {loading ? "Humanizing..." : isHumanized ? "✅ Done!" : "⚡ Humanize Now"}
            </button>
          </div>
        </div>

        {/* Trust badges */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
            flexWrap: "wrap",
            justifyContent: "center",
            animation: "fadeInUp 0.6s ease 0.5s both",
          }}
        >
          <span style={{ fontSize: "0.8rem", color: "var(--color-text-subtle)" }}>Bypasses:</span>
          {["GPTZero", "Turnitin", "Originality.ai", "Copyleaks", "Winston AI"].map((tool) => (
            <span
              key={tool}
              style={{
                fontSize: "0.8rem",
                color: "var(--color-text-muted)",
                padding: "4px 12px",
                borderRadius: "var(--radius-full)",
                border: "1px solid var(--color-border)",
                background: "rgba(255,255,255,0.03)",
              }}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
