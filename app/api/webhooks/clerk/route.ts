import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { createUser, updateUser, deleteUser } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  // If no webhook secret, accept all events (dev mode)
  if (!WEBHOOK_SECRET) {
    console.warn("[Clerk Webhook] No CLERK_WEBHOOK_SECRET set — processing without verification (dev mode)");
    const payload = await req.json();
    return handleEvent(payload);
  }

  // Verify webhook signature
  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return NextResponse.json({ error: "Missing svix headers" }, { status: 400 });
  }

  const body = await req.text();
  const wh = new Webhook(WEBHOOK_SECRET);

  let event: WebhookEvent;
  try {
    event = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("[Clerk Webhook] Verification failed:", err);
    return NextResponse.json({ error: "Verification failed" }, { status: 400 });
  }

  return handleEvent(event);
}

async function handleEvent(event: WebhookEvent) {
  const { type } = event;

  try {
    switch (type) {
      case "user.created": {
        const { id, email_addresses, first_name, last_name, image_url } = event.data;
        const primaryEmail = email_addresses?.[0]?.email_address;

        if (!primaryEmail) {
          console.error("[Clerk Webhook] user.created: No email found");
          return NextResponse.json({ error: "No email" }, { status: 400 });
        }

        await createUser({
          clerkId: id,
          email: primaryEmail,
          firstName: first_name,
          lastName: last_name,
          avatarUrl: image_url,
        });

        console.log(`[Clerk Webhook] User created: ${primaryEmail}`);
        break;
      }

      case "user.updated": {
        const { id, email_addresses, first_name, last_name, image_url } = event.data;
        const primaryEmail = email_addresses?.[0]?.email_address;

        await updateUser(id, {
          email: primaryEmail,
          firstName: first_name,
          lastName: last_name,
          avatarUrl: image_url,
        });

        console.log(`[Clerk Webhook] User updated: ${id}`);
        break;
      }

      case "user.deleted": {
        const { id } = event.data;
        if (id) {
          await deleteUser(id);
          console.log(`[Clerk Webhook] User deleted: ${id}`);
        }
        break;
      }

      default:
        console.log(`[Clerk Webhook] Unhandled event type: ${type}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(`[Clerk Webhook] Error handling ${type}:`, error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
