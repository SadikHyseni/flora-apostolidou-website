"use client";

import { useState } from "react";

type Props = {
  serviceId: string;
  startTime: string; // ISO, e.g. "2026-12-10T14:00:00+02:00"
  name: string;
  phone: string;
  email?: string;
  lang?: "el" | "en";
};

export default function PayDepositButton(props: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function pay() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(props),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url; // go to Stripe's secure payment page
    } else {
      setError(data.error ?? "Κάτι πήγε στραβά");
      setLoading(false);
    }
  }

  return (
    <>
      <button onClick={pay} disabled={loading}>
        {loading ? "Μεταφορά στην πληρωμή..." : "Πληρωμή & επιβεβαίωση"}
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
