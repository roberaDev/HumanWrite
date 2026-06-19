import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your free HumanWrite account and start humanizing AI text instantly.",
};

export default function SignUpPage() {
  return (
    <SignUp
      appearance={{
        elements: {
          rootBox: {
            width: "100%",
            maxWidth: "420px",
          },
          card: {
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            backdropFilter: "blur(20px)",
          },
          headerTitle: {
            fontFamily: "var(--font-heading)",
            color: "#f1f0ff",
          },
          headerSubtitle: {
            color: "#8b8ba7",
          },
          formFieldLabel: {
            color: "#8b8ba7",
          },
          formFieldInput: {
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#f1f0ff",
            borderRadius: "10px",
          },
          formButtonPrimary: {
            background: "linear-gradient(135deg, #6366f1, #7c3aed)",
            borderRadius: "999px",
            fontWeight: "600",
            boxShadow: "0 0 20px rgba(99,102,241,0.3)",
          },
          footerActionLink: {
            color: "#818cf8",
          },
          socialButtonsBlockButton: {
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#f1f0ff",
            borderRadius: "10px",
          },
          dividerLine: {
            background: "rgba(255,255,255,0.08)",
          },
          dividerText: {
            color: "#5a5a7a",
          },
        },
      }}
    />
  );
}
