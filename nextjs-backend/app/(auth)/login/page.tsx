import Link from "next/link";
import { login } from "../actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string; next?: string }>;
}) {
  const { error, message, next } = await searchParams;
  return (
    <main className="auth">
      <h1>Σύνδεση</h1>
      {message === "check-email" && (
        <p role="status">Σας στείλαμε email. Πατήστε τον σύνδεσμο για να ενεργοποιήσετε τον λογαριασμό σας.</p>
      )}
      {error && <p role="alert">{error}</p>}
      <form action={login}>
        <input type="hidden" name="next" value={next ?? ""} />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />

        <label htmlFor="password">Κωδικός</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />

        <button type="submit">Σύνδεση</button>
      </form>
      <p>Δεν έχετε λογαριασμό; <Link href="/register">Εγγραφή</Link></p>
    </main>
  );
}
