import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { ensureUser } from "@/lib/db";
import { AppHeader } from "@/components/app/app-header";
import { PricingToggle } from "@/components/app/pricing-toggle";

export const metadata: Metadata = {
  title: "Settings — HumanWrite",
  description: "Manage your HumanWrite profile, subscription, and preferences.",
};

const PLAN_DETAILS: Record<string, { label: string; color: string; credits: string; price: string }> = {
  free:  { label: "Free",  color: "#8b8ba7", credits: "300 words/mo",   price: "$0/mo"    },
  basic: { label: "Basic", color: "#06b6d4", credits: "7,000 words/mo",  price: "$6.99/mo" },
  pro:   { label: "Pro",   color: "#6366f1", credits: "25,000 words/mo", price: "$23.99/mo"},
  ultra: { label: "Ultra", color: "#a855f7", credits: "50,000 words/mo", price: "$42.99/mo"},
};

export default async function SettingsPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const [user, clerkUser] = await Promise.all([ensureUser(userId), currentUser()]);

  const credits  = user?.credits ?? 300;
  const plan     = user?.plan    ?? "free";
  const planInfo = PLAN_DETAILS[plan] ?? PLAN_DETAILS.free;

  const fullName    = [clerkUser?.firstName, clerkUser?.lastName].filter(Boolean).join(" ");
  const email       = clerkUser?.emailAddresses?.[0]?.emailAddress ?? "";
  const avatarUrl   = clerkUser?.imageUrl;
  const memberSince = clerkUser?.createdAt
    ? new Date(clerkUser.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : "—";

  const PLAN_MAX: Record<string, number> = { free: 300, basic: 7000, pro: 25000, ultra: 50000 };
  const planMax   = PLAN_MAX[plan] ?? 300;
  const creditPct = Math.min(100, (credits / planMax) * 100);

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      <AppHeader credits={credits} plan={plan} />

      <main style={{ maxWidth: "820px", margin: "0 auto", padding: "2rem 1.5rem 5rem" }}>

        {/* ── Page title ── */}
        <div style={{ marginBottom: "2.5rem" }}>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.3rem" }}>
            ⚙️ Settings
          </h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
            Manage your account, subscription, and preferences.
          </p>
        </div>

        {/* ── Profile Card ── */}
        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-text-subtle)", marginBottom: "0.75rem" }}>
            Profile
          </h2>
          <div style={{ padding: "1.5rem", borderRadius: "16px", border: "1px solid var(--color-border)", background: "rgba(255,255,255,0.02)", display: "flex", alignItems: "center", gap: "1.25rem" }}>
            {/* Avatar */}
            <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: avatarUrl ? "transparent" : "linear-gradient(135deg, #6366f1, #a855f7)", overflow: "hidden", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", border: "2px solid rgba(99,102,241,0.3)" }}>
              {avatarUrl
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={avatarUrl} alt="Avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                : (fullName?.charAt(0) ?? "U").toUpperCase()}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.2rem" }}>
                {fullName || "Your Account"}
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.2rem" }}>{email}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--color-text-subtle)" }}>Member since {memberSince}</div>
            </div>

            <a href="https://accounts.clerk.dev/user" target="_blank" rel="noopener noreferrer"
              style={{ padding: "0.5rem 1rem", borderRadius: "8px", border: "1px solid var(--color-border)", background: "rgba(255,255,255,0.04)", color: "var(--color-text-muted)", textDecoration: "none", fontSize: "0.8rem", fontWeight: 600, flexShrink: 0 }}>
              Edit Profile ↗
            </a>
          </div>
        </section>

        {/* ── Current Plan Card ── */}
        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-text-subtle)", marginBottom: "0.75rem" }}>
            Current Subscription
          </h2>
          <div style={{ borderRadius: "16px", border: "1px solid var(--color-border)", background: "rgba(255,255,255,0.02)", overflow: "hidden" }}>
            {/* Plan row */}
            <div style={{ padding: "1.5rem", borderBottom: "1px solid var(--color-border)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.3rem" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.2rem" }}>
                    {planInfo.label} Plan
                  </span>
                  <span style={{ padding: "2px 8px", borderRadius: "99px", fontSize: "0.7rem", fontWeight: 700, background: `${planInfo.color}20`, color: planInfo.color, border: `1px solid ${planInfo.color}40` }}>
                    ACTIVE
                  </span>
                </div>
                <div style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                  {planInfo.credits} · {planInfo.price}
                </div>
              </div>
              {plan === "free" && (
                <a href="#upgrade" style={{ padding: "0.6rem 1.25rem", borderRadius: "8px", background: "linear-gradient(135deg, #6366f1, #7c3aed)", color: "#fff", textDecoration: "none", fontSize: "0.82rem", fontWeight: 700, boxShadow: "0 0 20px rgba(99,102,241,0.3)" }}>
                  ⚡ Upgrade Plan
                </a>
              )}
            </div>

            {/* Credits bar */}
            <div style={{ padding: "1.25rem 1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: "0.6rem" }}>
                <span style={{ color: "var(--color-text-muted)" }}>🪙 Credits Remaining</span>
                <span style={{ fontWeight: 700, color: "#818cf8" }}>{credits.toLocaleString()} / {planMax.toLocaleString()}</span>
              </div>
              <div style={{ height: "8px", borderRadius: "99px", background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: "99px", background: credits < 500 ? "linear-gradient(90deg, #ef4444, #f97316)" : "linear-gradient(90deg, #6366f1, #a855f7)", width: `${creditPct}%`, transition: "width 1s ease" }} />
              </div>
            </div>
          </div>
        </section>

        {/* ── Upgrade Plans ── */}
        <section id="upgrade" style={{ marginBottom: "2rem", scrollMarginTop: "80px" }}>
          <h2 style={{ fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-text-subtle)", marginBottom: "0.75rem" }}>
            {plan === "free" ? "⚡ Upgrade Your Plan" : "🔄 Change Plan"}
          </h2>
          <PricingToggle currentPlan={plan} />
        </section>

        {/* ── Quick Links ── */}
        <section>
          <h2 style={{ fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-text-subtle)", marginBottom: "0.75rem" }}>
            Quick Links
          </h2>
          <div style={{ borderRadius: "16px", border: "1px solid var(--color-border)", overflow: "hidden", background: "rgba(255,255,255,0.02)" }}>
            {[
              { href: "/humanize", icon: "✍️", label: "Go to Humanizer" },
              { href: "/history",  icon: "📜", label: "View History"    },
              { href: "/dashboard",icon: "⚡", label: "Back to Dashboard"},
            ].map((link, i, arr) => (
              <a key={link.href} href={link.href}
                style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "1rem 1.25rem", borderBottom: i < arr.length - 1 ? "1px solid var(--color-border)" : "none", textDecoration: "none", color: "var(--color-text-muted)", fontSize: "0.9rem", fontWeight: 500 }}>
                <span>{link.icon}</span>
                <span>{link.label}</span>
                <span style={{ marginLeft: "auto", opacity: 0.4 }}>→</span>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
