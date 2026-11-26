import { stripe } from "@/lib/stripe";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const session = session_id ? await stripe.checkout.sessions.retrieve(session_id) : null;
  const paid = session?.payment_status === "paid";

  return (
    <main style={{ maxWidth: 560, margin: "80px auto", padding: 24, textAlign: "center" }}>
      <h1>{paid ? "Το ραντεβού σας επιβεβαιώθηκε" : "Η πληρωμή δεν ολοκληρώθηκε"}</h1>
      <p>
        {paid
          ? "Θα λάβετε email επιβεβαίωσης. Σας περιμένουμε!"
          : "Δοκιμάστε ξανά ή επικοινωνήστε μαζί μας."}
      </p>
      <a href="/">Επιστροφή στην αρχική</a>
    </main>
  );
}
