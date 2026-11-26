import { redirect } from "next/navigation";
import { createClient, getUserWithRole } from "@/lib/supabase/server";

export default async function AccountPage() {
  const me = await getUserWithRole();
  if (!me) redirect("/login");

  const supabase = await createClient();
  const { data: bookings } = await supabase
    .from("bookings")
    .select("id, start_time, status, deposit_cents, services(name_el)")
    .order("start_time", { ascending: false });

  return (
    <main className="account">
      <h1>Γεια σας, {me.profile?.full_name}</h1>
      <h2>Τα ραντεβού μου</h2>
      {!bookings?.length && <p>Δεν έχετε ραντεβού ακόμα.</p>}
      <ul>
        {bookings?.map((b: any) => (
          <li key={b.id}>
            <strong>{b.services?.name_el}</strong>{" · "}
            {new Date(b.start_time).toLocaleString("el-GR", { timeZone: "Europe/Athens" })}{" · "}
            {b.status === "confirmed" ? "Επιβεβαιωμένο" : b.status}
          </li>
        ))}
      </ul>
      <form action="/auth/signout" method="post">
        <button type="submit">Αποσύνδεση</button>
      </form>
    </main>
  );
}
