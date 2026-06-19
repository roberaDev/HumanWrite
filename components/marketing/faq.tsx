"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Will HumanWrite really bypass AI detectors?",
    a: "Yes. HumanWrite is specifically engineered to produce text that passes GPTZero, Turnitin, Originality.ai, Copyleaks, Winston AI, and other popular detectors. Our users report a 99%+ pass rate on all major platforms.",
  },
  {
    q: "Does humanizing change the meaning of my text?",
    a: "No. HumanWrite preserves your original meaning, facts, and structure while rewriting the phrasing, sentence flow, and vocabulary to sound more natural. You stay in control — always review the output before using it.",
  },
  {
    q: "What's the difference between the four modes?",
    a: "Standard keeps your content balanced and natural. Creative adds personality and flair. Formal produces polished, professional language ideal for business or academic writing. Casual gives you a conversational, relaxed tone for blogs and social media.",
  },
  {
    q: "How does the credit system work?",
    a: "Credits are simple: 1 credit = 1 word humanized. Your monthly plan includes a set number of words, which resets each billing cycle. You can also buy one-time credit packs if you need more.",
  },
  {
    q: "Is my content private and secure?",
    a: "Absolutely. All text is processed securely over encrypted connections. We do not store, share, or use your content to train AI models. Your data stays yours.",
  },
  {
    q: "Can I use HumanWrite via API?",
    a: "Yes — the Agency plan includes full API access with your own API key. You can integrate HumanWrite into any tool, CMS, or automation pipeline using our simple REST API.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      style={{ padding: "6rem 1.5rem", maxWidth: "800px", margin: "0 auto" }}
    >
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            borderRadius: "var(--radius-full)",
            background: "rgba(168,85,247,0.1)",
            border: "1px solid rgba(168,85,247,0.25)",
            fontSize: "0.8rem",
            fontWeight: 700,
            color: "#a855f7",
            marginBottom: "1.25rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          FAQ
        </div>
        <h2 style={{ marginBottom: "1rem" }}>
          Frequently asked{" "}
          <span
            style={{
              background: "var(--gradient-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            questions
          </span>
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {faqs.map((faq, i) => (
          <div
            key={i}
            style={{
              borderRadius: "var(--radius-lg)",
              background: open === i ? "rgba(99,102,241,0.06)" : "rgba(255,255,255,0.02)",
              border: open === i ? "1px solid rgba(99,102,241,0.3)" : "1px solid var(--color-border)",
              overflow: "hidden",
              transition: "all 0.25s ease",
            }}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                width: "100%",
                padding: "1.25rem 1.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "0.975rem",
                  color: open === i ? "var(--color-text)" : "var(--color-text-muted)",
                  transition: "color 0.2s",
                }}
              >
                {faq.q}
              </span>
              <span
                style={{
                  flexShrink: 0,
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  background: open === i ? "var(--gradient-primary)" : "rgba(255,255,255,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.875rem",
                  color: open === i ? "white" : "var(--color-text-muted)",
                  transition: "all 0.25s",
                  transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                }}
              >
                +
              </span>
            </button>
            {open === i && (
              <div
                style={{
                  padding: "0 1.5rem 1.25rem",
                  color: "var(--color-text-muted)",
                  lineHeight: 1.7,
                  fontSize: "0.9rem",
                  animation: "fadeIn 0.2s ease",
                }}
              >
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
