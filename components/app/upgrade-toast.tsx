"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const PLAN_LABELS: Record<string, string> = {
  basic: "Basic",
  pro: "Pro",
  ultra: "Ultra",
};

export function UpgradeToast() {
  const searchParams = useSearchParams();
  const upgraded = searchParams.get("upgraded");
  const plan = searchParams.get("plan");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (upgraded === "true") {
      setVisible(true);
      // Auto-dismiss after 6 seconds
      const t = setTimeout(() => setVisible(false), 6000);
      // Clean URL without reload
      window.history.replaceState({}, "", "/dashboard");
      return () => clearTimeout(t);
    }
  }, [upgraded]);

  if (!visible) return null;

  const planLabel = plan ? (PLAN_LABELS[plan] ?? plan) : "Premium";

  return (
    <div
      style={{
        position: "fixed",
        top: "80px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        animation: "slideDown 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.9rem",
          padding: "1rem 1.5rem",
          borderRadius: "16px",
          background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.1))",
          border: "1px solid rgba(99,102,241,0.35)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 8px 40px rgba(99,102,241,0.3), 0 2px 8px rgba(0,0,0,0.4)",
          minWidth: "320px",
          maxWidth: "480px",
        }}
      >
        <span style={{ fontSize: "1.8rem" }}>🎉</span>
        <div>
          <div
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              fontSize: "1rem",
              marginBottom: "0.15rem",
              background: "linear-gradient(135deg, #818cf8, #a78bfa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Welcome to {planLabel}!
          </div>
          <div style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
            Your credits have been added. Start humanizing! ✍️
          </div>
        </div>
        <button
          onClick={() => setVisible(false)}
          style={{
            marginLeft: "auto",
            background: "none",
            border: "none",
            color: "var(--color-text-subtle)",
            cursor: "pointer",
            fontSize: "1.1rem",
            lineHeight: 1,
            padding: "0.2rem",
            flexShrink: 0,
          }}
          aria-label="Dismiss"
        >
          ×
        </button>
      </div>
    </div>
  );
}
