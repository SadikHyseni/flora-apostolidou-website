import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { createClient } from "@/lib/supabase/server";

// POST /api/checkout
// body: { serviceId, startTime (ISO), name, phone, email?, lang? }
export async function POST(req: Request) {
  const { serviceId, startTime, name, phone, email, lang } = await req.json();

  // Link the booking to the logged-in customer, if any
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!serviceId || !startTime || !name || !phone) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  // 1. Price comes from the database, never from the browser
  const { data: service, error: svcErr } = await supabaseAdmin
    .from("services")
    .select("*")
    .eq("id", serviceId)
    .eq("active", true)
    .single();
  if (svcErr || !service) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 });
  }

  const start = new Date(startTime);
  const end = new Date(start.getTime() + service.duration_min * 60_000);

  // 2. Hold the slot as "pending" (the unique index blocks double bookings)
  const { data: booking, error: bookErr } = await supabaseAdmin
    .from("bookings")
    .insert({
      service_id: service.id,
      customer_id: user?.id ?? null,
      customer_name: name,
      customer_phone: phone,
      customer_email: email ?? user?.email ?? null,
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      deposit_cents: service.deposit_cents,
    })
    .select()
    .single();
  if (bookErr || !booking) {
    return NextResponse.json({ error: "This time was just taken" }, { status: 409 });
  }

  // 3. Create the Stripe Checkout page for the deposit
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    locale: lang === "en" ? "en" : "el",
    customer_email: email || user?.email || undefined,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: service.deposit_cents,
          product_data: {
            name: `Προκαταβολή: ${service.name_el}`,
            description: start.toLocaleString("el-GR", { timeZone: "Europe/Athens" }),
          },
        },
      },
    ],
    metadata: { booking_id: booking.id },
    expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // slot held for 30 min
    success_url: `${site}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${site}/#booking`,
  });

  await supabaseAdmin
    .from("bookings")
    .update({ stripe_session_id: session.id })
    .eq("id", booking.id);

  return NextResponse.json({ url: session.url });
}
