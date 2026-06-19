import { auth, currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { Polar } from "@polar-sh/sdk";

// Plan → credits mapping (words per billing period)
const PLAN_CREDITS: Record<string, number> = {
  POLAR_PRODUCT_ID_BASIC_MONTHLY: 7000,
  POLAR_PRODUCT_ID_BASIC_YEARLY: 7000,
  POLAR_PRODUCT_ID_PRO_MONTHLY: 25000,
  POLAR_PRODUCT_ID_PRO_YEARLY: 25000,
  POLAR_PRODUCT_ID_ULTRA_MONTHLY: 50000,
  POLAR_PRODUCT_ID_ULTRA_YEARLY: 50000,
};

// Map each product ID env key to its human-readable plan name stored in Supabase
const PRODUCT_TO_PLAN: Record<string, string> = {
  [process.env.POLAR_PRODUCT_ID_BASIC_MONTHLY!]: "basic",
  [process.env.POLAR_PRODUCT_ID_BASIC_YEARLY!]: "basic",
  [process.env.POLAR_PRODUCT_ID_PRO_MONTHLY!]: "pro",
  [process.env.POLAR_PRODUCT_ID_PRO_YEARLY!]: "pro",
  [process.env.POLAR_PRODUCT_ID_ULTRA_MONTHLY!]: "ultra",
  [process.env.POLAR_PRODUCT_ID_ULTRA_YEARLY!]: "ultra",
};

export async function GET(req: NextRequest) {
  try {
    // 1. Authenticate
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.redirect(new URL("/sign-in", req.url));
    }

    // 2. Get product ID from query string
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId");

    if (!productId || !PRODUCT_TO_PLAN[productId]) {
      return NextResponse.json(
        { error: "Invalid or missing productId." },
        { status: 400 }
      );
    }

    // 3. Get customer email from Clerk
    const clerkUser = await currentUser();
    const customerEmail =
      clerkUser?.emailAddresses?.[0]?.emailAddress ?? undefined;

    // 4. Create Polar checkout session
    const polar = new Polar({
      accessToken: process.env.POLAR_ACCESS_TOKEN!,
      server: "sandbox", // Switch to "production" when going live
    });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const checkout = await polar.checkouts.create({
      products: [productId],
      customerEmail,
      successUrl: `${appUrl}/dashboard?upgraded=true&plan=${PRODUCT_TO_PLAN[productId]}`,
      metadata: {
        clerkId: userId,
        productId,
      },
    });

    // 5. Redirect to Polar hosted checkout
    return NextResponse.redirect(checkout.url);
  } catch (err) {
    console.error("[/api/checkout] Error:", err);
    return NextResponse.json(
      { error: "Failed to create checkout session. Please try again." },
      { status: 500 }
    );
  }
}

// Export credits map so webhook can use it
export { PLAN_CREDITS, PRODUCT_TO_PLAN };
