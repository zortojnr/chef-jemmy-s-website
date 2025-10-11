"use client";

import { useState } from "react";

type BuyButtonProps = {
  label?: string;
  amount: number;
  currencyCode?: string; // default NGN
  customerName: string;
  customerEmail: string;
  paymentDescription?: string;
};

export default function BuyButton({
  label = "Buy Now",
  amount,
  currencyCode = "NGN",
  customerName,
  customerEmail,
  paymentDescription = "Checkout",
}: BuyButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/payments/monnify/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, currencyCode, customerName, customerEmail, paymentDescription }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Payment initialization failed");
      }
      const url = data?.checkoutUrl || data?.paymentUrl || data?.responseBody?.checkoutUrl;
      if (url) {
        window.location.href = url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (e: any) {
      setError(e?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end">
      <button className="btn btn-primary" onClick={handleClick} disabled={loading}>
        {loading ? "Redirecting..." : label}
      </button>
      {error && <span className="text-sm text-red-600 mt-1">{error}</span>}
    </div>
  );
}