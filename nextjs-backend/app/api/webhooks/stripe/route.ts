import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase-admin";

// Stripe calls this after payment. Only this route confirms bookings.
export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature!, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const bookingId = session.metadata?.booking_id;
    if (bookingId && session.payment_status === "paid") {
      await supabaseAdmin
        .from("bookings")
        .update({
          status: "confirmed",
          stripe_payment_id: session.payment_intent as string,
        })
        .eq("id", bookingId);
      // TODO: send confirmation email (e.g. with Resend)
    }
  }

  if (event.type === "checkout.session.expired") {
    const session = event.data.object as Stripe.Checkout.Session;
    const bookingId = session.metadata?.booking_id;
    if (bookingId) {
      // Free the slot if they never paid
      await supabaseAdmin
        .from("bookings")
        .update({ status: "expired" })
        .eq("id", bookingId)
        .eq("status", "pending");
    }
  }

  return NextResponse.json({ received: true });
}
