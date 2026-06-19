import { NextRequest, NextResponse } from "next/server";
import { validateEvent, WebhookVerificationError } from "@polar-sh/sdk/webhooks";
import { updateUserPlan } from "@/lib/db";

// Credits granted per plan per billing period
const PLAN_CREDITS: Record<string, number> = {
  basic: 7000,
  pro: 25000,
  ultra: 50000,
  free: 300,
};

// Map Polar product IDs → internal plan names
function getProductPlan(productId: string): string {
  const map: Record<string, string> = {
    [process.env.POLAR_PRODUCT_ID_BASIC_MONTHLY ?? ""]: "basic",
    [process.env.POLAR_PRODUCT_ID_BASIC_YEARLY  ?? ""]: "basic",
    [process.env.POLAR_PRODUCT_ID_PRO_MONTHLY   ?? ""]: "pro",
    [process.env.POLAR_PRODUCT_ID_PRO_YEARLY    ?? ""]: "pro",
    [process.env.POLAR_PRODUCT_ID_ULTRA_MONTHLY ?? ""]: "ultra",
    [process.env.POLAR_PRODUCT_ID_ULTRA_YEARLY  ?? ""]: "ultra",
  };
  return map[productId] ?? "free";
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const headers = Object.fromEntries(req.headers.entries());

  // 1. Verify webhook signature
  let event;
  try {
    event = validateEvent(body, headers, process.env.POLAR_WEBHOOK_SECRET!);
  } catch (err) {
    if (err instanceof WebhookVerificationError) {
      console.error("[polar-webhook] Invalid signature:", err.message);
      return NextResponse.json({ error: "Invalid signature" }, { status: 403 });
    }
    throw err;
  }

  console.log(`[polar-webhook] Received event: ${event.type}`);

  try {
    // 2. subscription.created — new subscriber
    if (event.type === "subscription.created") {
      const sub = event.data;
      const clerkId = (sub.metadata?.clerkId ?? sub.metadata?.clerk_id) as string | undefined;
      const productId = sub.productId;

      if (!clerkId) {
        console.warn("[polar-webhook] subscription.created: missing clerkId in metadata");
        return NextResponse.json({ received: true });
      }

      const plan = getProductPlan(productId);
      await updateUserPlan(clerkId, plan, PLAN_CREDITS[plan] ?? 300);
      console.log(`✅ New subscription: ${plan} for Clerk user ${clerkId}`);
    }

    // 3. subscription.updated — renewal or plan change
    else if (event.type === "subscription.updated") {
      const sub = event.data;
      const clerkId = (sub.metadata?.clerkId ?? sub.metadata?.clerk_id) as string | undefined;
      const productId = sub.productId;

      if (!clerkId) {
        console.warn("[polar-webhook] subscription.updated: missing clerkId in metadata");
        return NextResponse.json({ received: true });
      }

      const plan = getProductPlan(productId);
      await updateUserPlan(clerkId, plan, PLAN_CREDITS[plan] ?? 300);
      console.log(`🔄 Updated subscription: ${plan} for Clerk user ${clerkId}`);
    }

    // 4. subscription.canceled — downgrade to free
    else if (event.type === "subscription.canceled") {
      const sub = event.data;
      const clerkId = (sub.metadata?.clerkId ?? sub.metadata?.clerk_id) as string | undefined;

      if (!clerkId) {
        console.warn("[polar-webhook] subscription.canceled: missing clerkId in metadata");
        return NextResponse.json({ received: true });
      }

      await updateUserPlan(clerkId, "free", PLAN_CREDITS.free);
      console.log(`⬇️ Canceled: downgraded to free for Clerk user ${clerkId}`);
    }

    // 5. order.paid — reserved for future one-time credit packs
    else if (event.type === "order.paid") {
      console.log("[polar-webhook] order.paid:", event.data.id);
    }

  } catch (err) {
    console.error("[polar-webhook] Handler error:", err);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
