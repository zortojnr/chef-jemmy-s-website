"use client";

import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("Subscribed! Check your inbox.");
        setEmail("");
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus(data?.error || "Subscription failed");
      }
    } catch (err) {
      setStatus("Network error. Please try again.");
    }
  }

  return (
    <footer className="mt-20">
      <div className="container-padded border-t border-[var(--color-gold)] pt-8 pb-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-heading text-[var(--color-cocoa)]">© {new Date().getFullYear()} Chef Jemmy. All rights reserved.</p>
          <form onSubmit={subscribe} className="flex gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="input"
              required
            />
            <button type="submit" className="btn btn-accent">Subscribe</button>
          </form>
          {status && <p className="font-body text-sm text-[var(--color-cocoa)]">{status}</p>}
          <div className="flex gap-6 text-[var(--color-cocoa)]">
            <a className="hover:text-[var(--color-gold)]" href="/privacy">Privacy</a>
            <a className="hover:text-[var(--color-gold)]" href="/terms">Terms</a>
            <a className="hover:text-[var(--color-gold)]" href="https://www.youtube.com/@ChefJemmy" target="_blank" rel="noreferrer">YouTube</a>
            <a className="hover:text-[var(--color-gold)]" href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}