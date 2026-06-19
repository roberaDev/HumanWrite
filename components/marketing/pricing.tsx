"use client";

import { useState } from "react";
import Link from "next/link";

const FREE_PLAN = {
  name: "Free",
  icon: "✦",
  color: "#8b8ba7",
  monthlyPrice: "$0",
  yearlyPrice: "$0",
  words: "300",
  description: "Try HumanWrite with no commitment.",
  features: [
    "300 words per month",
    "Standard mode only",
    "Basic humanization",
    "Copy to clipboard",
    "No credit card required",
  ],
  cta: "Start for Free",
  href: "/sign-up",
  popular: false,
};

const PAID_PLANS = [
  {
    name: "Basic",
    icon: "✦",
    color: "#06b6d4",
    monthlyPrice: "$6.99",
    yearlyMonthlyPrice: "$3.49",
    yearlyTotal: "$41.88/yr",
    words: "7,000",
    description: "For students and casual writers.",
    features: [
      "7,000 words per month",
      "All 4 humanization modes",
      "Full history access",
      "Standard support",
    ],
    cta: "Get Basic",
    href: "/sign-up",
    popular: false,
  },
  {
    name: "Pro",
    icon: "⚡",
    color: "#6366f1",
    monthlyPrice: "$23.99",
    yearlyMonthlyPrice: "$11.99",
    yearlyTotal: "$143.88/yr",
    words: "25,000",
    description: "For professionals & content creators.",
    features: [
      "25,000 words per month",
      "All 4 humanization modes",
      "Full history access",
      "Priority support",
      "API access (coming soon)",
    ],
    cta: "Get Pro",
    href: "/sign-up",
    popular: true,
  },
  {
    name: "Ultra",
    icon: "👑",
    color: "#a855f7",
    monthlyPrice: "$42.99",
    yearlyMonthlyPrice: "$21.49",
    yearlyTotal: "$257.88/yr",
    words: "50,000",
    description: "For agencies & high-volume creators.",
    features: [
      "50,000 words per month",
      "All 4 humanization modes",
      "Full history access",
      "Priority 24/7 support",
      "API access (coming soon)",
      "Early access to new features",
    ],
    cta: "Get Ultra",
    href: "/sign-up",
    popular: false,
  },
];

export function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" style={{ padding: "6rem 1.5rem", maxWidth: "1200px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 16px", borderRadius: "var(--radius-full)", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", fontSize: "0.8rem", fontWeight: 700, color: "#10b981", marginBottom: "1.25rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Pricing
        </div>
        <h2 style={{ marginBottom: "1rem" }}>
          Simple,{" "}
          <span style={{ background: "var(--gradient-primary)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            transparent pricing
          </span>
        </h2>
        <p style={{ color: "var(--color-text-muted)", fontSize: "1.1rem", maxWidth: "460px", margin: "0 auto 2rem" }}>
          Start free. Upgrade when you need more. Cancel anytime.
        </p>

        {/* Monthly / Yearly toggle */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem 1rem", borderRadius: "99px", border: "1px solid var(--color-border)", background: "rgba(255,255,255,0.02)" }}>
          <span style={{ fontSize: "0.85rem", fontWeight: billing === "monthly" ? 700 : 400, color: billing === "monthly" ? "var(--color-text)" : "var(--color-text-subtle)", transition: "all 0.2s" }}>
            Monthly
          </span>
          <button
            id="pricing-billing-toggle"
            onClick={() => setBilling(billing === "monthly" ? "yearly" : "monthly")}
            style={{ position: "relative", width: "48px", height: "26px", borderRadius: "99px", border: "none", cursor: "pointer", background: billing === "yearly" ? "linear-gradient(135deg, #6366f1, #a855f7)" : "rgba(255,255,255,0.1)", transition: "background 0.3s", padding: 0, flexShrink: 0 }}
            aria-label="Toggle billing period"
          >
            <span style={{ position: "absolute", top: "3px", left: billing === "yearly" ? "25px" : "3px", width: "20px", height: "20px", borderRadius: "50%", background: "#fff", transition: "left 0.3s", boxShadow: "0 2px 6px rgba(0,0,0,0.3)" }} />
          </button>
          <span style={{ fontSize: "0.85rem", fontWeight: billing === "yearly" ? 700 : 400, color: billing === "yearly" ? "var(--color-text)" : "var(--color-text-subtle)", transition: "all 0.2s", display: "flex", alignItems: "center", gap: "0.4rem" }}>
            Yearly
            <span style={{ padding: "2px 7px", borderRadius: "99px", fontSize: "0.65rem", fontWeight: 800, background: "rgba(99,102,241,0.15)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.25)" }}>
              SAVE 50%
            </span>
          </span>
        </div>
      </div>

      {/* Free + Paid grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "1.25rem", alignItems: "start" }}>
        {/* Free card */}
        <div style={{ borderRadius: "var(--radius-xl)", padding: "1.75rem", background: "rgba(255,255,255,0.02)", border: "1px solid var(--color-border)", transition: "transform 0.3s ease" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 12px", borderRadius: "var(--radius-full)", background: `${FREE_PLAN.color}15`, border: `1px solid ${FREE_PLAN.color}30`, fontSize: "0.8rem", fontWeight: 700, color: FREE_PLAN.color, marginBottom: "0.75rem" }}>
            {FREE_PLAN.icon} {FREE_PLAN.name}
          </div>
          <div style={{ fontFamily: "var(--font-heading)", fontSize: "2.75rem", fontWeight: 900, lineHeight: 1, marginBottom: "0.25rem" }}>$0</div>
          <div style={{ fontSize: "0.85rem", fontWeight: 600, color: FREE_PLAN.color, marginBottom: "0.3rem" }}>{FREE_PLAN.words} words/mo</div>
          <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "1.25rem" }}>{FREE_PLAN.description}</p>
          <ul style={{ listStyle: "none", marginBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
            {FREE_PLAN.features.map((f) => (
              <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                <span style={{ color: "#10b981", flexShrink: 0 }}>✓</span>{f}
              </li>
            ))}
          </ul>
          <Link href={FREE_PLAN.href} className="btn btn-secondary" style={{ width: "100%", justifyContent: "center", fontSize: "0.9rem" }}>
            {FREE_PLAN.cta}
          </Link>
        </div>

        {/* Paid plan cards */}
        {PAID_PLANS.map((plan) => (
          <div
            key={plan.name}
            style={{ borderRadius: "var(--radius-xl)", padding: plan.popular ? "0" : "1.75rem", background: plan.popular ? "transparent" : "rgba(255,255,255,0.02)", border: plan.popular ? "none" : "1px solid var(--color-border)", position: "relative", transition: "transform 0.3s ease" }}
            onMouseEnter={(e) => { if (!plan.popular) (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
            onMouseLeave={(e) => { if (!plan.popular) (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
          >
            {plan.popular && (
              <>
                <div style={{ position: "absolute", inset: 0, borderRadius: "var(--radius-xl)", padding: "1px", background: "var(--gradient-primary)", WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }} />
                <div style={{ position: "absolute", top: "-14px", left: "50%", transform: "translateX(-50%)", padding: "4px 16px", borderRadius: "var(--radius-full)", background: "var(--gradient-primary)", fontSize: "0.72rem", fontWeight: 700, color: "white", whiteSpace: "nowrap", boxShadow: "var(--shadow-glow)" }}>
                  ⭐ Most Popular
                </div>
              </>
            )}

            <div style={{ padding: plan.popular ? "1.75rem" : "0", background: plan.popular ? "rgba(99,102,241,0.06)" : "transparent", borderRadius: plan.popular ? "calc(var(--radius-xl) - 1px)" : "0" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 12px", borderRadius: "var(--radius-full)", background: `${plan.color}15`, border: `1px solid ${plan.color}30`, fontSize: "0.8rem", fontWeight: 700, color: plan.color, marginBottom: "0.75rem" }}>
                {plan.icon} {plan.name}
              </div>

              {/* Price display */}
              <div style={{ display: "flex", alignItems: "baseline", gap: "4px", marginBottom: "0.15rem" }}>
                <span style={{ fontFamily: "var(--font-heading)", fontSize: "2.75rem", fontWeight: 900, lineHeight: 1 }}>
                  {billing === "monthly" ? plan.monthlyPrice : plan.yearlyMonthlyPrice}
                </span>
                <span style={{ color: "var(--color-text-subtle)", fontSize: "0.875rem" }}>/mo</span>
              </div>

              {billing === "yearly" && (
                <div style={{ fontSize: "0.75rem", color: "var(--color-text-subtle)", marginBottom: "0.15rem" }}>
                  {plan.yearlyTotal} · billed annually
                </div>
              )}

              <div style={{ fontSize: "0.875rem", fontWeight: 600, color: plan.color, marginTop: "0.3rem", marginBottom: "0.35rem" }}>{plan.words} words/mo</div>
              <p style={{ fontSize: "0.875rem", color: "var(--color-text-muted)", marginBottom: "1.25rem" }}>{plan.description}</p>

              <ul style={{ listStyle: "none", marginBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                {plan.features.map((f) => (
                  <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
                    <span style={{ color: "#10b981", flexShrink: 0 }}>✓</span>{f}
                  </li>
                ))}
              </ul>

              <Link href={plan.href} className={plan.popular ? "btn btn-primary" : "btn btn-secondary"} style={{ width: "100%", justifyContent: "center", fontSize: "0.9rem" }}>
                {plan.cta} {plan.popular && "→"}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <p style={{ textAlign: "center", marginTop: "2.5rem", color: "var(--color-text-subtle)", fontSize: "0.875rem" }}>
        🔒 No contracts. Cancel anytime. All paid plans include a 7-day money-back guarantee.
      </p>
    </section>
  );
}
