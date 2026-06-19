"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

interface AppHeaderProps {
  credits: number;
  plan: string;
  userName?: string | null;
}

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: "⚡" },
  { href: "/humanize", label: "Humanize", icon: "✍️" },
  { href: "/history", label: "History", icon: "📜" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
];

const PLAN_COLORS: Record<string, string> = {
  free: "#8b8ba7",
  starter: "#06b6d4",
  pro: "#6366f1",
  agency: "#a855f7",
};

export function AppHeader({ credits, plan, userName }: AppHeaderProps) {
  const pathname = usePathname();

  const planColor = PLAN_COLORS[plan] || PLAN_COLORS.free;
  const isUnlimited = plan === "agency";

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        background: "rgba(10,10,20,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        {/* Logo */}
        <Link
          href="/dashboard"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #6366f1, #7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
              boxShadow: "0 0 20px rgba(99,102,241,0.4)",
            }}
          >
            ✍️
          </div>
          <span
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              fontSize: "1.1rem",
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            HumanWrite
          </span>
        </Link>

        {/* Nav */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
          }}
        >
          {NAV_LINKS.map(({ href, label, icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "0.4rem 0.85rem",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  fontWeight: isActive ? 600 : 500,
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                  background: isActive
                    ? "rgba(99,102,241,0.12)"
                    : "transparent",
                  color: isActive ? "#818cf8" : "var(--color-text-muted)",
                  border: isActive
                    ? "1px solid rgba(99,102,241,0.2)"
                    : "1px solid transparent",
                }}
              >
                <span style={{ fontSize: "0.8rem" }}>{icon}</span>
                <span className="nav-label">{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right side: credits + user */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {/* Credit Badge */}
          <Link
            href="/settings"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "0.4rem 0.85rem",
              borderRadius: "99px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              textDecoration: "none",
              transition: "all 0.2s ease",
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: "0.85rem" }}>🪙</span>
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "0.85rem",
                color: "#f1f0ff",
              }}
            >
              {isUnlimited
                ? "∞"
                : credits >= 1000
                ? `${(credits / 1000).toFixed(1)}k`
                : credits.toLocaleString()}
            </span>
            <span
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: planColor,
                padding: "1px 6px",
                background: `${planColor}18`,
                borderRadius: "4px",
                border: `1px solid ${planColor}30`,
              }}
            >
              {plan}
            </span>
          </Link>

          {/* User Button */}
          <UserButton
            appearance={{
              elements: {
                avatarBox: { width: "34px", height: "34px" },
              },
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .nav-label { display: none; }
        }
      `}</style>
    </header>
  );
}
