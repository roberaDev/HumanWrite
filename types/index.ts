// ============================================
// HumanWrite — TypeScript Types
// ============================================

export type HumanizeMode = "standard" | "creative" | "formal" | "casual";

export type Plan = "free" | "starter" | "pro" | "agency";

export interface User {
  id: string;
  clerk_id: string;
  email: string;
  credits: number;
  plan: Plan;
  created_at: string;
}

export interface Humanization {
  id: string;
  user_id: string;
  input_text: string;
  output_text: string;
  mode: HumanizeMode;
  word_count: number;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  polar_subscription_id: string;
  plan: Plan;
  status: "active" | "cancelled" | "past_due";
  renews_at: string;
}

export interface CreditLog {
  id: string;
  user_id: string;
  amount: number; // negative = deduction, positive = addition
  reason: string;
  created_at: string;
}

export const PLAN_CREDITS: Record<Plan, number> = {
  free: 5000,
  starter: 30000,
  pro: 100000,
  agency: -1, // -1 = unlimited
};

export const PLAN_PRICES: Record<Plan, number> = {
  free: 0,
  starter: 9,
  pro: 29,
  agency: 79,
};

export const HUMANIZE_MODES: { value: HumanizeMode; label: string; description: string }[] = [
  { value: "standard", label: "Standard", description: "Balanced, natural-sounding rewrite" },
  { value: "creative", label: "Creative", description: "Expressive, engaging, with personality" },
  { value: "formal", label: "Formal", description: "Professional, structured, academic tone" },
  { value: "casual", label: "Casual", description: "Conversational, relaxed, everyday language" },
];
