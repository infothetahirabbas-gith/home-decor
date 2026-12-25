"use client";

import { useEffect, useState } from "react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try { setSaved(Boolean(localStorage.getItem("hd-newsletter-interest"))); } catch {}
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    try { localStorage.setItem("hd-newsletter-interest", email.trim()); } catch {}
    setError("");
    setSaved(true);
  };

  if (saved) {
    return (
      <p className={compact ? "text-sm text-cream/80" : "rounded-2xl border border-line bg-linen px-6 py-5 text-cocoa"}>
        Thank you. Your interest is saved in this browser. Our newsletter provider is not connected yet, so no email has been sent anywhere and nothing will arrive until we launch it properly.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor={compact ? "nl-email-footer" : "nl-email-home"}>Email address</label>
        <input
          id={compact ? "nl-email-footer" : "nl-email-home"}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className={compact
            ? "w-full rounded-full border border-cream/25 bg-transparent px-5 py-3 text-cream outline-none placeholder:text-cream/50 focus:border-brass"
            : "w-full rounded-full border border-line bg-linen px-5 py-3.5 text-ink outline-none placeholder:text-cocoa/50 focus:border-brass"}
        />
        <button type="submit" className="shrink-0 rounded-full bg-clay px-7 py-3 font-bold text-cream hover:bg-clay-deep">
          Join the list
        </button>
      </div>
      {error && <p className="mt-2 text-sm font-semibold text-terracotta" role="alert">{error}</p>}
      <p className={compact ? "mt-3 text-xs leading-relaxed text-cream/55" : "mt-3 text-xs leading-relaxed text-cocoa/65"}>
        Honest note: our newsletter provider is not connected yet. Registering interest saves your email only in this browser until the provider is live. No spam, ever.
      </p>
    </form>
  );
}
