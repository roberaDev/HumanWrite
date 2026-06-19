import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ensureUser } from "@/lib/db";
import { supabaseAdmin } from "@/lib/supabase";
import { AppHeader } from "@/components/app/app-header";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "History",
  description: "View and manage all your past text humanizations.",
};

const MODE_ICONS: Record<string, string> = {
  standard: "⚖️",
  creative: "🎨",
  formal: "💼",
  casual: "😊",
};

const MODE_COLORS: Record<string, string> = {
  standard: "rgba(99,102,241,0.15)",
  creative: "rgba(168,85,247,0.15)",
  formal: "rgba(6,182,212,0.15)",
  casual: "rgba(16,185,129,0.15)",
};

const PAGE_SIZE = 10;

export default async function HistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; mode?: string }>;
}) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const user = await ensureUser(userId);
  const credits = user?.credits ?? 300;
  const plan = user?.plan ?? "free";

  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page ?? "1"));
  const modeFilter = params.mode ?? "all";

  // Build query
  let query = supabaseAdmin
    .from("humanizations")
    .select("*", { count: "exact" })
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);

  if (modeFilter !== "all") {
    query = query.eq("mode", modeFilter);
  }

  const { data: items, count } = await query;
  const totalPages = Math.ceil((count ?? 0) / PAGE_SIZE);

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      <AppHeader credits={credits} plan={plan} />

      <main
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "2rem 1.5rem 4rem",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "2rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.75rem",
                fontWeight: 800,
                marginBottom: "0.3rem",
              }}
            >
              📜 History
            </h1>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
              {count ?? 0} total humanization{count !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Mode filter */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {["all", "standard", "creative", "formal", "casual"].map((m) => (
              <Link
                key={m}
                href={`/history?mode=${m}&page=1`}
                style={{
                  padding: "0.35rem 0.85rem",
                  borderRadius: "99px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "all 0.2s",
                  background:
                    modeFilter === m
                      ? "linear-gradient(135deg, #6366f1, #7c3aed)"
                      : "rgba(255,255,255,0.04)",
                  color: modeFilter === m ? "#fff" : "var(--color-text-muted)",
                  border:
                    modeFilter === m
                      ? "1px solid transparent"
                      : "1px solid var(--color-border)",
                }}
              >
                {m === "all"
                  ? "All"
                  : `${MODE_ICONS[m]} ${m.charAt(0).toUpperCase() + m.slice(1)}`}
              </Link>
            ))}
          </div>
        </div>

        {/* List */}
        {!items || items.length === 0 ? (
          <div
            style={{
              padding: "4rem",
              textAlign: "center",
              borderRadius: "16px",
              border: "1px solid var(--color-border)",
              background: "rgba(255,255,255,0.02)",
            }}
          >
            <div style={{ fontSize: "3rem", opacity: 0.3, marginBottom: "1rem" }}>
              📜
            </div>
            <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
              {modeFilter !== "all"
                ? `No ${modeFilter} humanizations yet.`
                : "No humanizations yet."}
            </p>
            <Link
              href="/humanize"
              style={{
                padding: "0.6rem 1.5rem",
                borderRadius: "99px",
                background: "linear-gradient(135deg, #6366f1, #7c3aed)",
                color: "#fff",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.875rem",
              }}
            >
              ✨ Humanize Your First Text
            </Link>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            {items.map(
              (item: {
                id: string;
                input_text: string;
                output_text: string;
                mode: string;
                word_count: number;
                created_at: string;
              }) => (
                <div
                  key={item.id}
                  style={{
                    padding: "1.25rem 1.5rem",
                    borderRadius: "14px",
                    border: "1px solid var(--color-border)",
                    background: "rgba(255,255,255,0.02)",
                    transition: "border-color 0.2s, background 0.2s",
                  }}
                >
                  {/* Top row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "0.75rem",
                      flexWrap: "wrap",
                      gap: "0.5rem",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <span
                        style={{
                          padding: "3px 10px",
                          borderRadius: "99px",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          background: MODE_COLORS[item.mode] ?? "rgba(99,102,241,0.15)",
                          color: "var(--color-text-muted)",
                          textTransform: "capitalize",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {MODE_ICONS[item.mode]} {item.mode}
                      </span>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--color-text-subtle)",
                        }}
                      >
                        {item.word_count} words
                      </span>
                    </div>
                    <span
                      style={{ fontSize: "0.75rem", color: "var(--color-text-subtle)" }}
                    >
                      {formatDate(item.created_at)}
                    </span>
                  </div>

                  {/* Input preview */}
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--color-text-muted)",
                      marginBottom: "0.5rem",
                      lineHeight: 1.6,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: "var(--color-text-subtle)",
                        marginRight: "6px",
                      }}
                    >
                      Input:
                    </span>
                    {item.input_text.slice(0, 120)}
                    {item.input_text.length > 120 ? "…" : ""}
                  </p>

                  {/* Output preview */}
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--color-text)",
                      lineHeight: 1.6,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: "#818cf8",
                        marginRight: "6px",
                      }}
                    >
                      Output:
                    </span>
                    {item.output_text.slice(0, 120)}
                    {item.output_text.length > 120 ? "…" : ""}
                  </p>
                </div>
              )
            )}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.5rem",
              marginTop: "2rem",
            }}
          >
            {page > 1 && (
              <Link
                href={`/history?mode=${modeFilter}&page=${page - 1}`}
                style={{
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  border: "1px solid var(--color-border)",
                  background: "rgba(255,255,255,0.04)",
                  color: "var(--color-text-muted)",
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                }}
              >
                ← Prev
              </Link>
            )}

            <span
              style={{
                padding: "0.5rem 1rem",
                fontSize: "0.82rem",
                color: "var(--color-text-muted)",
              }}
            >
              Page {page} of {totalPages}
            </span>

            {page < totalPages && (
              <Link
                href={`/history?mode=${modeFilter}&page=${page + 1}`}
                style={{
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  border: "1px solid var(--color-border)",
                  background: "rgba(255,255,255,0.04)",
                  color: "var(--color-text-muted)",
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                }}
              >
                Next →
              </Link>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
