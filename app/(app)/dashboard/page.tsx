import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ensureUser } from "@/lib/db";
import { supabaseAdmin } from "@/lib/supabase";
import { AppHeader } from "@/components/app/app-header";
import { UpgradeToast } from "@/components/app/upgrade-toast";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your HumanWrite dashboard — manage credits, view history, and humanize text.",
};

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  // Get or auto-create user in Supabase
  const user = await ensureUser(userId);

  const credits = user?.credits ?? 300;
  const plan = user?.plan ?? "free";
  const firstName = user?.first_name ?? "Writer";

  // Fetch stats in parallel
  const [humanizationsResult, wordsResult] = await Promise.all([
    user
      ? supabaseAdmin
          .from("humanizations")
          .select("id", { count: "exact", head: true })
          .eq("user_id", user.id)
      : Promise.resolve({ count: 0 }),
    user
      ? supabaseAdmin
          .from("humanizations")
          .select("word_count")
          .eq("user_id", user.id)
      : Promise.resolve({ data: [] }),
  ]);

  const totalHumanizations = humanizationsResult.count ?? 0;
  const totalWords = Array.isArray(wordsResult.data)
    ? wordsResult.data.reduce(
        (sum: number, row: { word_count: number }) => sum + (row.word_count ?? 0),
        0
      )
    : 0;

  // Fetch last 5 humanizations
  const { data: recent } = user
    ? await supabaseAdmin
        .from("humanizations")
        .select("id, input_text, output_text, mode, word_count, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(5)
    : { data: [] };

  const PLAN_LIMITS: Record<string, number> = {
    free: 300,
    basic: 7000,
    pro: 25000,
    ultra: 50000,
  };
  const planLimit = PLAN_LIMITS[plan] ?? 300;
  const creditPct = Math.min(100, (credits / planLimit) * 100);

  const PLAN_LABELS: Record<string, string> = {
    free: "Free",
    basic: "Basic",
    pro: "Pro",
    ultra: "Ultra",
  };

  const stats = [
    {
      label: "Credits Remaining",
      value: plan === "agency" ? "∞" : credits.toLocaleString(),
      icon: "🪙",
      color: "#6366f1",
    },
    {
      label: "Total Humanizations",
      value: totalHumanizations.toLocaleString(),
      icon: "✍️",
      color: "#7c3aed",
    },
    {
      label: "Words Processed",
      value:
        totalWords >= 1000
          ? `${(totalWords / 1000).toFixed(1)}k`
          : totalWords.toLocaleString(),
      icon: "📝",
      color: "#06b6d4",
    },
    {
      label: "Current Plan",
      value: PLAN_LABELS[plan] ?? "Free",
      icon: "📋",
      color: "#10b981",
    },
  ];

  const MODE_ICONS: Record<string, string> = {
    standard: "⚖️",
    creative: "🎨",
    formal: "💼",
    casual: "😊",
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      <Suspense fallback={null}>
        <UpgradeToast />
      </Suspense>
      <AppHeader credits={credits} plan={plan} userName={firstName} />

      <main
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "2rem 1.5rem 4rem",
        }}
      >
        {/* Welcome */}
        <div style={{ marginBottom: "2.5rem" }}>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "2rem",
              fontWeight: 800,
              marginBottom: "0.4rem",
            }}
          >
            Welcome back, {firstName} 👋
          </h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
            Your AI writing humanizer is ready. Let&apos;s make some magic.
          </p>
        </div>

        {/* Stats Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                padding: "1.5rem",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--color-border)",
                transition: "border-color 0.2s",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "0.75rem",
                }}
              >
                <span style={{ fontSize: "1.2rem" }}>{stat.icon}</span>
                <span
                  style={{
                    color: "var(--color-text-subtle)",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {stat.label}
                </span>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.75rem",
                  fontWeight: 800,
                  color: stat.color,
                }}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Credit Progress Bar */}
        {plan !== "ultra" && (
          <div
            style={{
              padding: "1.25rem 1.5rem",
              borderRadius: "16px",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--color-border)",
              marginBottom: "2rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.75rem",
                fontSize: "0.82rem",
              }}
            >
              <span style={{ fontWeight: 600, color: "var(--color-text-muted)" }}>
                Monthly Credit Usage
              </span>
              <span style={{ color: "#818cf8", fontWeight: 700 }}>
                {credits.toLocaleString()} / {planLimit.toLocaleString()} credits
              </span>
            </div>
            <div
              style={{
                height: "8px",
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
                  width: `${creditPct}%`,
                  transition: "width 1s ease",
                }}
              />
            </div>
          </div>
        )}

        {/* 2-col: Quick Actions + Recent History */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.6fr",
            gap: "1rem",
          }}
        >
          {/* Quick Actions */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <p
              style={{
                fontSize: "0.78rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--color-text-subtle)",
                marginBottom: "0.25rem",
              }}
            >
              Quick Actions
            </p>

            {[
              {
                href: "/humanize",
                icon: "⚡",
                title: "Humanize Text",
                desc: "Transform AI text into natural human writing.",
                accent: true,
              },
              {
                href: "/history",
                icon: "📜",
                title: "View History",
                desc: "Review and reopen past humanizations.",
                accent: false,
              },
              {
                href: "/settings",
                icon: "⚙️",
                title: "Settings & Billing",
                desc: "Manage subscription and preferences.",
                accent: false,
              },
            ].map((action) => (
              <Link
                key={action.href}
                href={action.href}
                style={{
                  padding: "1.25rem",
                  borderRadius: "14px",
                  background: action.accent
                    ? "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(124,58,237,0.06))"
                    : "rgba(255,255,255,0.02)",
                  border: action.accent
                    ? "1px solid rgba(99,102,241,0.2)"
                    : "1px solid var(--color-border)",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  transition: "all 0.2s ease",
                }}
              >
                <span style={{ fontSize: "1.5rem" }}>{action.icon}</span>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      color: "var(--color-text)",
                      marginBottom: "2px",
                    }}
                  >
                    {action.title}
                  </div>
                  <div
                    style={{ fontSize: "0.78rem", color: "var(--color-text-muted)" }}
                  >
                    {action.desc}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Recent History */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "0.75rem",
              }}
            >
              <p
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "var(--color-text-subtle)",
                }}
              >
                Recent Humanizations
              </p>
              {totalHumanizations > 0 && (
                <Link
                  href="/history"
                  style={{
                    fontSize: "0.75rem",
                    color: "#818cf8",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  View all →
                </Link>
              )}
            </div>

            <div
              style={{
                borderRadius: "16px",
                border: "1px solid var(--color-border)",
                overflow: "hidden",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              {!recent || recent.length === 0 ? (
                <div
                  style={{
                    padding: "3rem",
                    textAlign: "center",
                    color: "var(--color-text-subtle)",
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "0.75rem", opacity: 0.4 }}>
                    ✍️
                  </div>
                  <p style={{ fontSize: "0.9rem" }}>No humanizations yet.</p>
                  <p style={{ fontSize: "0.8rem", marginTop: "4px" }}>
                    Head to{" "}
                    <Link href="/humanize" style={{ color: "#818cf8" }}>
                      Humanize
                    </Link>{" "}
                    to get started!
                  </p>
                </div>
              ) : (
                recent.map(
                  (
                    item: {
                      id: string;
                      input_text: string;
                      output_text: string;
                      mode: string;
                      word_count: number;
                      created_at: string;
                    },
                    i: number
                  ) => (
                    <div
                      key={item.id}
                      style={{
                        padding: "1rem 1.25rem",
                        borderBottom:
                          i < recent.length - 1
                            ? "1px solid var(--color-border)"
                            : "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                      }}
                    >
                      <span style={{ fontSize: "1.1rem" }}>
                        {MODE_ICONS[item.mode] ?? "✍️"}
                      </span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p
                          style={{
                            fontSize: "0.85rem",
                            color: "var(--color-text)",
                            fontWeight: 500,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.input_text.slice(0, 70)}…
                        </p>
                        <p
                          style={{
                            fontSize: "0.72rem",
                            color: "var(--color-text-subtle)",
                            marginTop: "2px",
                          }}
                        >
                          {item.word_count} words ·{" "}
                          {item.mode.charAt(0).toUpperCase() + item.mode.slice(1)} ·{" "}
                          {new Date(item.created_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                  )
                )
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
