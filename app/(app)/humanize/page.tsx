import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { ensureUser } from "@/lib/db";
import { AppHeader } from "@/components/app/app-header";
import { HumanizerEditor } from "@/components/app/humanizer-editor";

export const metadata: Metadata = {
  title: "Humanize Text",
  description: "Transform AI-generated text into natural, undetectable human writing.",
};

export default async function HumanizePage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  // Get or auto-create user in Supabase
  const user = await ensureUser(userId);

  // If user not in DB yet (webhook delay), show sensible defaults
  const credits = user?.credits ?? 300;
  const plan = user?.plan ?? "free";
  const firstName = user?.first_name ?? null;

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      <AppHeader credits={credits} plan={plan} userName={firstName} />

      <main
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "2rem 1.5rem 4rem",
        }}
      >
        {/* Page header */}
        <div style={{ marginBottom: "2rem" }}>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "1.75rem",
              fontWeight: 800,
              marginBottom: "0.4rem",
            }}
          >
            ✍️ Humanize Text
          </h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
            Paste AI-generated text, choose a writing mode, and watch it transform in
            real time.
          </p>
        </div>

        {/* The interactive editor — all AI streaming happens client-side */}
        <HumanizerEditor initialCredits={credits} plan={plan} />
      </main>
    </div>
  );
}
