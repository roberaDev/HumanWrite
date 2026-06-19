"use client";

import { useState, useRef, useCallback } from "react";

// ============================================
// Types
// ============================================
type Mode = "standard" | "creative" | "formal" | "casual";
type Status = "idle" | "loading" | "streaming" | "done" | "error";

interface HumanizerEditorProps {
  initialCredits: number;
  plan: string;
}

const MODES: { id: Mode; label: string; icon: string; desc: string }[] = [
  { id: "standard", label: "Standard", icon: "⚖️", desc: "Natural & balanced" },
  { id: "creative", label: "Creative", icon: "🎨", desc: "Vivid & expressive" },
  { id: "formal", label: "Formal", icon: "💼", desc: "Professional & polished" },
  { id: "casual", label: "Casual", icon: "😊", desc: "Friendly & relaxed" },
];

// ============================================
// HumanizerEditor
// ============================================
export function HumanizerEditor({ initialCredits, plan }: HumanizerEditorProps) {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [mode, setMode] = useState<Mode>("standard");
  const [status, setStatus] = useState<Status>("idle");
  const [credits, setCredits] = useState(initialCredits);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [wordsUsed, setWordsUsed] = useState(0);
  const outputRef = useRef<HTMLDivElement>(null);

  const wordCount = inputText.trim()
    ? inputText.trim().split(/\s+/).filter(Boolean).length
    : 0;

  const PLAN_LIMITS: Record<string, number> = {
    free: 300,
    basic: 7000,
    pro: 25000,
    ultra: 50000,
  };
  const planLimit = PLAN_LIMITS[plan] ?? 300;
  const isUnlimited = plan === "agency" || plan === "ultra";
  const canAfford = isUnlimited || credits >= wordCount;
  const canHumanize = wordCount >= 5 && wordCount <= planLimit && canAfford && status === "idle";

  const handleHumanize = useCallback(async () => {
    if (!canHumanize) return;

    setStatus("loading");
    setError(null);
    setOutputText("");
    setWordsUsed(0);

    try {
      const res = await fetch("/api/humanize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, mode }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong");
      }

      // Read stream
      const reader = res.body?.getReader();
      if (!reader) throw new Error("No stream available");

      const decoder = new TextDecoder();
      setStatus("streaming");

      // Extract headers
      const remaining = parseInt(res.headers.get("X-Credits-Remaining") || "0");
      const used = parseInt(res.headers.get("X-Words-Used") || "0");
      setWordsUsed(used);
      setCredits(remaining);

      let done = false;
      while (!done) {
        const { value, done: streamDone } = await reader.read();
        done = streamDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          setOutputText((prev) => {
            const next = prev + chunk;
            // Auto-scroll output
            setTimeout(() => {
              if (outputRef.current) {
                outputRef.current.scrollTop = outputRef.current.scrollHeight;
              }
            }, 0);
            return next;
          });
        }
      }

      setStatus("done");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      setStatus("error");
    }
  }, [canHumanize, inputText, mode]);

  const handleCopy = async () => {
    if (!outputText) return;
    await navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setStatus("idle");
    setError(null);
  };

  const outputWordCount = outputText.trim()
    ? outputText.trim().split(/\s+/).filter(Boolean).length
    : 0;

  // ── Rendered ──────────────────────────────────────────────────
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Mode Selector */}
      <div>
        <p
          style={{
            fontSize: "0.8rem",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--color-text-subtle)",
            marginBottom: "0.75rem",
          }}
        >
          Writing Mode
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0.6rem",
          }}
        >
          {MODES.map((m) => {
            const isActive = mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                style={{
                  padding: "0.75rem",
                  borderRadius: "12px",
                  border: isActive
                    ? "1px solid rgba(99,102,241,0.5)"
                    : "1px solid var(--color-border)",
                  background: isActive
                    ? "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(124,58,237,0.08))"
                    : "rgba(255,255,255,0.02)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  textAlign: "center",
                  boxShadow: isActive
                    ? "0 0 20px rgba(99,102,241,0.15), inset 0 1px 0 rgba(255,255,255,0.05)"
                    : "none",
                }}
              >
                <div style={{ fontSize: "1.2rem", marginBottom: "4px" }}>
                  {m.icon}
                </div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    color: isActive ? "#818cf8" : "var(--color-text)",
                    marginBottom: "2px",
                  }}
                >
                  {m.label}
                </div>
                <div
                  style={{
                    fontSize: "0.7rem",
                    color: "var(--color-text-subtle)",
                  }}
                >
                  {m.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editor Split */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          minHeight: "420px",
        }}
      >
        {/* ── Left Pane: Input ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            borderRadius: "16px",
            border: "1px solid var(--color-border)",
            background: "rgba(255,255,255,0.02)",
            overflow: "hidden",
          }}
        >
          {/* Pane Header */}
          <div
            style={{
              padding: "0.75rem 1rem",
              borderBottom: "1px solid var(--color-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--color-text-subtle)",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              AI Text Input
            </span>
            <span
              style={{
                fontSize: "0.75rem",
                color:
                  wordCount > planLimit
                    ? "var(--color-error)"
                    : !canAfford && wordCount > 0
                    ? "var(--color-warning)"
                    : "var(--color-text-muted)",
                fontWeight: 500,
              }}
            >
              {wordCount.toLocaleString()} / {planLimit.toLocaleString()} words
            </span>
          </div>

          {/* Textarea */}
          <textarea
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              if (status === "error") handleReset();
            }}
            placeholder="Paste your AI-generated text here…

Example: 'In today's rapidly evolving digital landscape, it is important to note that artificial intelligence has become an integral component of numerous industries, fundamentally transforming the way organizations operate and deliver value to their stakeholders.'"
            disabled={status === "loading" || status === "streaming"}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              resize: "none",
              padding: "1rem",
              color: "var(--color-text)",
              fontSize: "0.92rem",
              lineHeight: 1.7,
              fontFamily: "var(--font-body)",
            }}
          />

          {/* Input Footer */}
          <div
            style={{
              padding: "0.75rem 1rem",
              borderTop: "1px solid var(--color-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Credit cost preview */}
            <span style={{ fontSize: "0.75rem", color: "var(--color-text-subtle)" }}>
              {wordCount > 0 ? (
                !canAfford ? (
                  <span style={{ color: "var(--color-warning)" }}>
                    ⚠️ Need {wordCount - credits} more credits
                  </span>
                ) : (
                  <span>
                    Cost:{" "}
                    <strong style={{ color: "#818cf8" }}>
                      {wordCount.toLocaleString()} credits
                    </strong>
                  </span>
                )
              ) : (
                "Paste text above to begin"
              )}
            </span>

            {/* Clear button */}
            {inputText && (
              <button
                onClick={() => {
                  setInputText("");
                  setOutputText("");
                  handleReset();
                }}
                style={{
                  fontSize: "0.72rem",
                  color: "var(--color-text-subtle)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  transition: "color 0.2s",
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* ── Right Pane: Output ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            borderRadius: "16px",
            border: `1px solid ${
              status === "streaming" || status === "done"
                ? "rgba(99,102,241,0.25)"
                : "var(--color-border)"
            }`,
            background:
              status === "streaming" || status === "done"
                ? "linear-gradient(135deg, rgba(99,102,241,0.05), rgba(124,58,237,0.03))"
                : "rgba(255,255,255,0.02)",
            overflow: "hidden",
            transition: "border-color 0.3s ease, background 0.3s ease",
          }}
        >
          {/* Pane Header */}
          <div
            style={{
              padding: "0.75rem 1rem",
              borderBottom: "1px solid var(--color-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--color-text-subtle)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                Humanized Output
              </span>
              {status === "streaming" && (
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#6366f1",
                    display: "inline-block",
                    animation: "pulse-dot 1s ease-in-out infinite",
                  }}
                />
              )}
              {status === "done" && (
                <span style={{ fontSize: "0.72rem", color: "var(--color-success)" }}>
                  ✓ Complete
                </span>
              )}
            </div>

            {/* Copy Button */}
            {outputText && (
              <button
                onClick={handleCopy}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  color: copied ? "var(--color-success)" : "var(--color-text-muted)",
                  background: copied
                    ? "rgba(16,185,129,0.1)"
                    : "rgba(255,255,255,0.04)",
                  border: `1px solid ${
                    copied ? "rgba(16,185,129,0.25)" : "var(--color-border)"
                  }`,
                  borderRadius: "6px",
                  cursor: "pointer",
                  padding: "3px 10px",
                  transition: "all 0.2s ease",
                }}
              >
                {copied ? "✓ Copied!" : "⧉ Copy"}
              </button>
            )}
          </div>

          {/* Output content */}
          <div
            ref={outputRef}
            style={{
              flex: 1,
              padding: "1rem",
              overflowY: "auto",
              fontSize: "0.92rem",
              lineHeight: 1.7,
              color: "var(--color-text)",
              fontFamily: "var(--font-body)",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {status === "idle" && !outputText && (
              <div
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.75rem",
                  color: "var(--color-text-subtle)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "2.5rem", opacity: 0.4 }}>✨</div>
                <p style={{ fontSize: "0.875rem" }}>
                  Your humanized text will appear here
                </p>
              </div>
            )}

            {status === "loading" && (
              <div
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1rem",
                  color: "var(--color-text-subtle)",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: "3px solid rgba(99,102,241,0.2)",
                    borderTopColor: "#6366f1",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                <p style={{ fontSize: "0.875rem" }}>Deducting credits…</p>
              </div>
            )}

            {status === "error" && (
              <div
                style={{
                  padding: "1.25rem",
                  borderRadius: "12px",
                  background: "rgba(239,68,68,0.08)",
                  border: "1px solid rgba(239,68,68,0.2)",
                  color: "var(--color-error)",
                  fontSize: "0.9rem",
                  lineHeight: 1.6,
                }}
              >
                <strong>⚠️ Error</strong>
                <br />
                {error}
              </div>
            )}

            {outputText && <>{outputText}</>}
          </div>

          {/* Output footer */}
          {outputText && (
            <div
              style={{
                padding: "0.75rem 1rem",
                borderTop: "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: "0.75rem",
                color: "var(--color-text-subtle)",
              }}
            >
              <span>
                {outputWordCount.toLocaleString()} words output
              </span>
              <span style={{ color: "var(--color-success)" }}>
                −{wordsUsed.toLocaleString()} credits used
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── Humanize Button ── */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <button
          onClick={handleHumanize}
          disabled={!canHumanize}
          style={{
            padding: "0.9rem 3rem",
            borderRadius: "99px",
            fontSize: "1rem",
            fontWeight: 700,
            fontFamily: "var(--font-heading)",
            cursor: canHumanize ? "pointer" : "not-allowed",
            border: "none",
            background: canHumanize
              ? "linear-gradient(135deg, #6366f1, #7c3aed)"
              : "rgba(255,255,255,0.06)",
            color: canHumanize ? "#ffffff" : "var(--color-text-subtle)",
            boxShadow: canHumanize
              ? "0 0 30px rgba(99,102,241,0.4), 0 4px 20px rgba(0,0,0,0.4)"
              : "none",
            transition: "all 0.3s ease",
            transform: canHumanize ? "scale(1)" : "scale(0.98)",
            letterSpacing: "0.02em",
            minWidth: "200px",
          }}
        >
          {status === "loading"
            ? "Checking credits…"
            : status === "streaming"
            ? "✨ Writing…"
            : status === "done"
            ? "✅ Humanize Again"
            : wordCount < 5
            ? "Enter text to begin"
            : !canAfford
            ? "⚠️ Insufficient Credits"
            : "✨ Humanize Text"}
        </button>
      </div>

      {/* Credits remaining bar */}
      {!isUnlimited && (
        <div
          style={{
            padding: "1rem 1.25rem",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid var(--color-border)",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <span style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", flexShrink: 0 }}>
            🪙 Credits
          </span>
          <div
            style={{
              flex: 1,
              height: "6px",
              borderRadius: "99px",
              background: "rgba(255,255,255,0.06)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: "99px",
                background: "linear-gradient(90deg, #6366f1, #a855f7)",
                width: `${Math.min(100, (credits / Math.max(credits + wordsUsed, planLimit)) * 100)}%`,
                transition: "width 0.8s ease",
              }}
            />
          </div>
          <span
            style={{
              fontSize: "0.8rem",
              fontWeight: 700,
              color: credits < (plan === "free" ? 50 : 500) ? "var(--color-warning)" : "#818cf8",
              flexShrink: 0,
            }}
          >
            {credits.toLocaleString()} left
          </span>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.7); }
        }
        @media (max-width: 768px) {
          .editor-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
