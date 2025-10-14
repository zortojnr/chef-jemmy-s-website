"use client";
import { useState } from "react";

type Props = {
  interest: string; // class title or identifier
};

export default function WaitlistSignup({ interest }: Props) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid email.");
      return;
    }
    try {
      setLoading(true);
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, interest }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("You're on the waitlist! We'll notify you.");
        setEmail("");
      } else {
        setStatus(data?.error || "Could not join waitlist. Please try again.");
      }
    } catch {
      setStatus("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-4 flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="input flex-1 border border-[var(--color-gold)]/40 focus:border-[var(--color-gold)] bg-white"
        required
      />
      <button type="submit" className="btn btn-accent min-w-[160px]" disabled={loading}>
        {loading ? "Joining..." : "Join the waitlist"}
      </button>
      {status && <span className="text-sm text-[var(--color-cocoa)]">{status}</span>}
    </form>
  );
}