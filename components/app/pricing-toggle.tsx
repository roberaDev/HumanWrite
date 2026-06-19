"use client";

import { useState } from "react";

interface Plan {
  key: string;
  name: string;
  icon: string;
  color: string;
  monthlyProductId: string;
  yearlyProductId: string;
  monthlyPrice: string;
  yearlyMonthlyPrice: string;
  yearlyTotalPrice: string;
  yearlyTotal: string;
  credits: string;
  features: string[];
  popular?: boolean;
}

const PLANS: Plan[] = [
  {
    key: "basic",
    name: "Basic",
    icon: "✦",
    color: "#06b6d4",
    monthlyProductId: process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID_BASIC_MONTHLY ?? "",
    yearlyProductId: process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID_BASIC_YEARLY ?? "",
    monthlyPrice: "$6.99",
    yearlyMonthlyPrice: "$3.49",
    yearlyTotalPrice: "$41.88",
    yearlyTotal: "billed yearly",
    credits: "7,000 words / mo",
    features: [
      "7,000 humanized words/month",
      "4 writing modes",
      "Full history access",
      "Standard support",
    ],
  },
  {
    key: "pro",
    name: "Pro",
    icon: "⚡",
    color: "#6366f1",
    monthlyProductId: process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID_PRO_MONTHLY ?? "",
    yearlyProductId: process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID_PRO_YEARLY ?? "",
    monthlyPrice: "$23.99",
    yearlyMonthlyPrice: "$11.99",
    yearlyTotalPrice: "$143.88",
    yearlyTotal: "billed yearly",
    credits: "25,000 words / mo",
    features: [
      "25,000 humanized words/month",
      "4 writing modes",
      "Full history access",
      "Priority support",
      "API access (coming soon)",
    ],
    popular: true,
  },
  {
    key: "ultra",
    name: "Ultra",
    icon: "👑",
    color: "#a855f7",
    monthlyProductId: process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID_ULTRA_MONTHLY ?? "",
    yearlyProductId: process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID_ULTRA_YEARLY ?? "",
    monthlyPrice: "$42.99",
    yearlyMonthlyPrice: "$21.49",
    yearlyTotalPrice: "$257.88",
    yearlyTotal: "billed yearly",
    credits: "50,000 words / mo",
    features: [
      "50,000 humanized words/month",
      "4 writing modes",
      "Full history access",
      "Priority 24/7 support",
      "API access (coming soon)",
      "Early access to new features",
    ],
  },
];

interface PricingToggleProps {
  currentPlan: string;
}

export function PricingToggle({ currentPlan }: PricingToggleProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <div>
      {/* Toggle */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.75rem",
          marginBottom: "2rem",
        }}
      >
        <span
          style={{
            fontSize: "0.85rem",
            fontWeight: billing === "monthly" ? 700 : 400,
            color: billing === "monthly" ? "var(--color-text)" : "var(--color-text-subtle)",
            transition: "all 0.2s",
          }}
        >
          Monthly
        </span>

        {/* Toggle switch */}
        <button
          id="billing-toggle"
          onClick={() => setBilling(billing === "monthly" ? "yearly" : "monthly")}
          style={{
            position: "relative",
            width: "52px",
            height: "28px",
            borderRadius: "99px",
            border: "none",
            cursor: "pointer",
            background:
              billing === "yearly"
                ? "linear-gradient(135deg, #6366f1, #a855f7)"
                : "rgba(255,255,255,0.1)",
            transition: "background 0.3s",
            padding: 0,
          }}
          aria-label="Toggle billing period"
        >
          <span
            style={{
              position: "absolute",
              top: "3px",
              left: billing === "yearly" ? "27px" : "3px",
              width: "22px",
              height: "22px",
              borderRadius: "50%",
              background: "#fff",
              transition: "left 0.3s",
              boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
            }}
          />
        </button>

        <span
          style={{
            fontSize: "0.85rem",
            fontWeight: billing === "yearly" ? 700 : 400,
            color: billing === "yearly" ? "var(--color-text)" : "var(--color-text-subtle)",
            transition: "all 0.2s",
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
          }}
        >
          Yearly
          <span
            style={{
              padding: "2px 8px",
              borderRadius: "99px",
              fontSize: "0.68rem",
              fontWeight: 800,
              background: "rgba(99,102,241,0.15)",
              color: "#818cf8",
              border: "1px solid rgba(99,102,241,0.25)",
            }}
          >
            SAVE 50%
          </span>
        </span>
      </div>

      {/* Plan cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1rem",
        }}
      >
        {PLANS.map((plan) => {
          const isCurrent = currentPlan === plan.key;
          const productId =
            billing === "monthly" ? plan.monthlyProductId : plan.yearlyProductId;

          return (
            <div
              key={plan.key}
              style={{
                position: "relative",
                borderRadius: "18px",
                border: plan.popular
                  ? `1px solid ${plan.color}60`
                  : isCurrent
                  ? `1px solid ${plan.color}40`
                  : "1px solid var(--color-border)",
                background: plan.popular
                  ? `linear-gradient(160deg, ${plan.color}12, rgba(0,0,0,0))`
                  : isCurrent
                  ? `${plan.color}08`
                  : "rgba(255,255,255,0.02)",
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                transition: "transform 0.2s, box-shadow 0.2s",
                boxShadow: plan.popular
                  ? `0 0 30px ${plan.color}20`
                  : "none",
              }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div
                  style={{
                    position: "absolute",
                    top: "-12px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    padding: "3px 14px",
                    borderRadius: "99px",
                    background: `linear-gradient(135deg, ${plan.color}, #a855f7)`,
                    fontSize: "0.68rem",
                    fontWeight: 800,
                    color: "#fff",
                    letterSpacing: "0.08em",
                    whiteSpace: "nowrap",
                  }}
                >
                  MOST POPULAR
                </div>
              )}

              {/* Plan header */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "1.1rem",
                      color: plan.color,
                    }}
                  >
                    {plan.icon}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 800,
                      fontSize: "1.1rem",
                      color: plan.color,
                    }}
                  >
                    {plan.name}
                  </span>
                  {isCurrent && (
                    <span
                      style={{
                        marginLeft: "auto",
                        padding: "2px 8px",
                        borderRadius: "99px",
                        fontSize: "0.65rem",
                        fontWeight: 800,
                        background: `${plan.color}20`,
                        color: plan.color,
                        border: `1px solid ${plan.color}40`,
                      }}
                    >
                      ACTIVE
                    </span>
                  )}
                </div>

                {/* Price */}
                <div
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "2rem",
                    fontWeight: 900,
                    lineHeight: 1,
                    marginBottom: "0.2rem",
                  }}
                >
                  {billing === "monthly"
                    ? plan.monthlyPrice
                    : plan.yearlyMonthlyPrice}
                  <span
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 500,
                      color: "var(--color-text-subtle)",
                    }}
                  >
                    /mo
                  </span>
                </div>

                {billing === "yearly" && (
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--color-text-subtle)",
                    }}
                  >
                    {plan.yearlyTotalPrice} {plan.yearlyTotal}
                  </div>
                )}

                <div
                  style={{
                    fontSize: "0.78rem",
                    color: plan.color,
                    fontWeight: 600,
                    marginTop: "0.4rem",
                  }}
                >
                  {plan.credits}
                </div>
              </div>

              {/* Features */}
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                  flex: 1,
                }}
              >
                {plan.features.map((f) => (
                  <li
                    key={f}
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--color-text-muted)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <span style={{ color: plan.color, fontWeight: 700 }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              {isCurrent ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "0.65rem",
                    borderRadius: "10px",
                    border: `1px solid ${plan.color}40`,
                    color: plan.color,
                    fontSize: "0.82rem",
                    fontWeight: 700,
                  }}
                >
                  ✓ Current Plan
                </div>
              ) : (
                <a
                  id={`checkout-${plan.key}-${billing}`}
                  href={`/api/checkout?productId=${productId}`}
                  style={{
                    display: "block",
                    textAlign: "center",
                    padding: "0.7rem",
                    borderRadius: "10px",
                    background: plan.popular
                      ? `linear-gradient(135deg, ${plan.color}, #a855f7)`
                      : `${plan.color}15`,
                    border: `1px solid ${plan.color}40`,
                    color: plan.popular ? "#fff" : plan.color,
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    textDecoration: "none",
                    transition: "opacity 0.2s, transform 0.15s",
                    boxShadow: plan.popular ? `0 4px 20px ${plan.color}30` : "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.opacity = "0.85";
                    (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
                    (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                  }}
                >
                  {currentPlan === "free"
                    ? `Get ${plan.name}`
                    : `Switch to ${plan.name}`}{" "}
                  →
                </a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
