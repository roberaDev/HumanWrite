import { supabaseAdmin } from "@/lib/supabase";
import { clerkClient } from "@clerk/nextjs/server";

// ============================================
// User Database Helpers (Server-side only)
// ============================================

/**
 * Get a user by their Clerk ID
 */
export async function getUserByClerkId(clerkId: string) {
  const { data, error } = await supabaseAdmin
    .from("users")
    .select("*")
    .eq("clerk_id", clerkId)
    .single();

  if (error && error.code !== "PGRST116") {
    console.error("Error fetching user:", error);
    throw error;
  }

  return data;
}

/**
 * Ensure user exists in Supabase — auto-creates from Clerk data if missing.
 * Race-condition safe: handles the case where multiple concurrent requests
 * all try to create the same user at once (e.g. on first page load).
 */
export async function ensureUser(clerkId: string) {
  // 1. Try to find existing user first
  const existing = await getUserByClerkId(clerkId);
  if (existing) return existing;

  // 2. Not found — fetch real data from Clerk
  const client = await clerkClient();
  const clerkUser = await client.users.getUser(clerkId);

  const email = clerkUser.emailAddresses?.[0]?.emailAddress ?? "";
  const firstName = clerkUser.firstName ?? null;
  const lastName = clerkUser.lastName ?? null;
  const avatarUrl = clerkUser.imageUrl ?? null;

  // 3. Upsert: insert but skip if already exists (handles race conditions)
  const { data, error } = await supabaseAdmin
    .from("users")
    .upsert(
      {
        clerk_id: clerkId,
        email,
        first_name: firstName,
        last_name: lastName,
        avatar_url: avatarUrl,
        credits: 300,
        plan: "free",
      },
      { onConflict: "clerk_id", ignoreDuplicates: false }
    )
    .select()
    .single();

  if (error) {
    // If we still get a conflict (edge case), just fetch the existing record
    if (error.code === "23505") {
      const fallback = await getUserByClerkId(clerkId);
      if (fallback) return fallback;
    }
    console.error("Error upserting user:", error);
    throw error;
  }

  console.log(`✅ Auto-created Supabase user for Clerk ID: ${clerkId}`);
  return data;
}


/**
 * Create a new user in Supabase (called from Clerk webhook or ensureUser)
 */
export async function createUser({
  clerkId,
  email,
  firstName,
  lastName,
  avatarUrl,
}: {
  clerkId: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  avatarUrl?: string | null;
}) {
  const { data, error } = await supabaseAdmin
    .from("users")
    .insert({
      clerk_id: clerkId,
      email,
      first_name: firstName || null,
      last_name: lastName || null,
      avatar_url: avatarUrl || null,
      credits: 300,
      plan: "free",
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating user:", error);
    throw error;
  }

  return data;
}

/**
 * Update user profile (called from Clerk webhook on user.updated)
 */
export async function updateUser(
  clerkId: string,
  updates: {
    email?: string;
    firstName?: string | null;
    lastName?: string | null;
    avatarUrl?: string | null;
  }
) {
  const { data, error } = await supabaseAdmin
    .from("users")
    .update({
      ...(updates.email && { email: updates.email }),
      ...(updates.firstName !== undefined && { first_name: updates.firstName }),
      ...(updates.lastName !== undefined && { last_name: updates.lastName }),
      ...(updates.avatarUrl !== undefined && { avatar_url: updates.avatarUrl }),
    })
    .eq("clerk_id", clerkId)
    .select()
    .single();

  if (error) {
    console.error("Error updating user:", error);
    throw error;
  }

  return data;
}

/**
 * Delete a user (called from Clerk webhook on user.deleted)
 */
export async function deleteUser(clerkId: string) {
  const { error } = await supabaseAdmin
    .from("users")
    .delete()
    .eq("clerk_id", clerkId);

  if (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
}

/**
 * Deduct credits from a user
 */
export async function deductCredits(userId: string, wordCount: number, reason: string) {
  // Get current credits
  const { data: user, error: fetchError } = await supabaseAdmin
    .from("users")
    .select("credits, plan")
    .eq("id", userId)
    .single();

  if (fetchError) throw fetchError;
  if (!user) throw new Error("User not found");

  // Ultra and Agency plans = unlimited (no credit deduction)
  if (user.plan === "ultra" || user.plan === "agency") return user.credits;

  // Check if enough credits
  if (user.credits < wordCount) {
    throw new Error("Insufficient credits");
  }

  const newBalance = user.credits - wordCount;

  // Update credits
  const { error: updateError } = await supabaseAdmin
    .from("users")
    .update({ credits: newBalance })
    .eq("id", userId);

  if (updateError) throw updateError;

  // Log the deduction
  await supabaseAdmin.from("credit_logs").insert({
    user_id: userId,
    amount: -wordCount,
    reason,
    balance_after: newBalance,
  });

  return newBalance;
}

/**
 * Add credits to a user
 */
export async function addCredits(userId: string, amount: number, reason: string) {
  const { data: user, error: fetchError } = await supabaseAdmin
    .from("users")
    .select("credits")
    .eq("id", userId)
    .single();

  if (fetchError) throw fetchError;
  if (!user) throw new Error("User not found");

  const newBalance = user.credits + amount;

  const { error: updateError } = await supabaseAdmin
    .from("users")
    .update({ credits: newBalance })
    .eq("id", userId);

  if (updateError) throw updateError;

  await supabaseAdmin.from("credit_logs").insert({
    user_id: userId,
    amount,
    reason,
    balance_after: newBalance,
  });

  return newBalance;
}

/**
 * Update a user's subscription plan and reset credits to the plan's monthly allocation.
 * Called from the Polar webhook when a subscription is created or updated.
 */
export async function updateUserPlan(
  clerkId: string,
  plan: string,
  credits: number
) {
  const { data, error } = await supabaseAdmin
    .from("users")
    .update({ plan, credits })
    .eq("clerk_id", clerkId)
    .select()
    .single();

  if (error) {
    console.error("Error updating user plan:", error);
    throw error;
  }

  // Log the credit grant
  if (data) {
    await supabaseAdmin.from("credit_logs").insert({
      user_id: data.id,
      amount: credits,
      reason: `plan_upgrade_${plan}`,
      balance_after: credits,
    });
  }

  return data;
}

/**
 * Add credits to a user by their Clerk ID (used for one-time top-ups).
 */
export async function addUserCreditsByClerkId(
  clerkId: string,
  amount: number,
  reason: string
) {
  const { data: user, error: fetchError } = await supabaseAdmin
    .from("users")
    .select("id, credits")
    .eq("clerk_id", clerkId)
    .single();

  if (fetchError) throw fetchError;
  if (!user) throw new Error("User not found");

  const newBalance = user.credits + amount;

  const { error: updateError } = await supabaseAdmin
    .from("users")
    .update({ credits: newBalance })
    .eq("clerk_id", clerkId);

  if (updateError) throw updateError;

  await supabaseAdmin.from("credit_logs").insert({
    user_id: user.id,
    amount,
    reason,
    balance_after: newBalance,
  });

  return newBalance;
}
