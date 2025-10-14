"use client";
import { useState } from "react";
import Link from "next/link";

type Props = {
  title: string;
  subtitle?: string;
  displayText?: string; // optional: phone or email to show/copy
  href?: string; // link to open (e.g., instagram url or mailto)
  accent?: "instagram" | "whatsapp" | "email";
  icon?: "instagram" | "whatsapp" | "email";
  showDetails?: boolean; // default true; when false, hide text and copy button
};

export default function ContactCard({ title, subtitle, displayText = "", href, accent, icon, showDetails = true }: Props) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(displayText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const accentClass =
    accent === "instagram"
      ? "bg-gradient-to-r from-pink-200 to-pink-100"
      : accent === "whatsapp"
      ? "bg-gradient-to-r from-green-200 to-green-100"
      : "bg-gradient-to-r from-blue-200 to-blue-100";

  const renderIcon = () => {
    const size = 28;
    switch (icon || accent) {
      case "instagram":
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm6.5-2.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
          </svg>
        );
      case "whatsapp":
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M20 4a10 10 0 0 0-15 12l-1 4 4-1A10 10 0 1 0 20 4zm-8 16a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm3.4-4.6c-.2.1-.9.4-1 .4-.3.1-.6.1-1-.1-.6-.3-1.1-.5-1.9-1.1-.7-.5-1.3-1.1-1.8-1.8-.4-.6-.8-1.4-.9-2 0-.4.2-.7.4-1 .1-.1.2-.2.3-.4.1-.1.2-.2.3-.2l.3-.1h.2c.2 0 .3 0 .4.2l.4.6.3.5c.1.2.1.4 0 .6-.1.2-.2.4-.3.6l-.1.2c-.1.1-.1.2 0 .4.1.2.3.5.6.8.3.3.6.6.9.8.3.2.6.4.8.5.1.1.3.1.4 0l.2-.1c.2-.1.3-.2.5-.3.2-.1.4-.1.6 0l.5.2.6.3c.2.1.3.3.3.5 0 .1 0 .3-.1.4-.1.2-.2.3-.3.4z" />
          </svg>
        );
      case "email":
      default:
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2v.2l9 5.6 9-5.6V7H3zm0 2.8V17h18V9.8l-9 5.6-9-5.6z" />
          </svg>
        );
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden ring-1 ring-[var(--color-gold)]/10`}>
      <div className={`${accentClass} p-4`}> 
        <h3 className="font-heading text-xl text-[var(--color-cocoa)]">{title}</h3>
        {subtitle && <p className="font-body text-sm text-[var(--color-charcoal)]/80">{subtitle}</p>}
      </div>
      <div className="p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/10 flex items-center justify-center text-[var(--color-cocoa)]">
            {renderIcon()}
          </div>
          {showDetails && displayText && (
            <p className="font-body text-[var(--color-charcoal)] break-all">{displayText}</p>
          )}
        </div>
        <div className="flex gap-2">
          {showDetails && displayText && (
            <button onClick={onCopy} className="btn btn-secondary min-w-[96px]">
              {copied ? "Copied!" : "Copy"}
            </button>
          )}
          {href && (
            href.startsWith("/") ? (
              <Link href={href} className="btn btn-primary">Open</Link>
            ) : (
              <a href={href} target="_blank" rel="noreferrer" className="btn btn-primary">Open</a>
            )
          )}
        </div>
      </div>
    </div>
  );
}