import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient, getUserWithRole } from "@/lib/supabase/server";

async function cancelBooking(formData: FormData) {
  "use server";
  const me = await getUserWithRole();
  if (!me?.isAdmin) return;
  const supabase = await createClient();
  await supabase.from("bookings").update({ status: "cancelled" }).eq("id", String(formData.get("id")));
  // Refund the deposit from the Stripe dashboard (or add stripe.refunds.create here)
  revalidatePath("/admin");
}

export default async function AdminPage() {
  const me = await getUserWithRole();
  if (!me) redirect("/login");
  if (!me.isAdmin) redirect("/account"); // customers can't see the admin area

  const supabase = await createClient();
  const { data: bookings } = await supabase
    .from("bookings")
    .select("id, start_time, status, customer_name, customer_phone, deposit_cents, services(name_el)")
    .gte("start_time", new Date().toISOString())
    .in("status", ["confirmed", "pending"])
    .order("start_time");

  return (
    <main className="admin">
      <h1>Πίνακας διαχείρισης</h1>
      <h2>Επόμενα ραντεβού</h2>
      <table>
        <thead>
          <tr><th>Ημερομηνία</th><th>Πελάτης</th><th>Τηλέφωνο</th><th>Υπηρεσία</th><th>Προκαταβολή</th><th></th></tr>
        </thead>
        <tbody>
          {bookings?.map((b: any) => (
            <tr key={b.id}>
              <td>{new Date(b.start_time).toLocaleString("el-GR", { timeZone: "Europe/Athens" })}</td>
              <td>{b.customer_name}</td>
              <td>{b.customer_phone}</td>
              <td>{b.services?.name_el}</td>
              <td>{b.status === "confirmed" ? `€${(b.deposit_cents / 100).toFixed(2)} ✓` : "Σε αναμονή"}</td>
              <td>
                <form action={cancelBooking}>
                  <input type="hidden" name="id" value={b.id} />
                  <button type="submit">Ακύρωση</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <form action="/auth/signout" method="post">
        <button type="submit">Αποσύνδεση</button>
      </form>
    </main>
  );
}
