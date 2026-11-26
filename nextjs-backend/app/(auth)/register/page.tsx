import Link from "next/link";
import { register } from "../actions";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="auth">
      <h1>Δημιουργία λογαριασμού</h1>
      {error && <p role="alert">{error}</p>}
      <form action={register}>
        <label htmlFor="full_name">Ονοματεπώνυμο</label>
        <input id="full_name" name="full_name" autoComplete="name" required />

        <label htmlFor="phone">Τηλέφωνο</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />

        <label htmlFor="password">Κωδικός (τουλάχιστον 8 χαρακτήρες)</label>
        <input id="password" name="password" type="password" minLength={8} autoComplete="new-password" required />

        <button type="submit">Εγγραφή</button>
      </form>
      <p>Έχετε ήδη λογαριασμό; <Link href="/login">Σύνδεση</Link></p>
    </main>
  );
}
