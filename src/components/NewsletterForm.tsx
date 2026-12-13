"use client";

import { useState } from "react";
import { Check } from "lucide-react";

/** Mock newsletter signup — no data leaves the browser. */
export function NewsletterForm() {
  const [done, setDone] = useState(false);
  return done ? (
    <p className="mt-3 flex items-center gap-2 text-sm text-lime">
      <Check className="h-4 w-4" /> You&apos;re on the list. (demo)
    </p>
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="mt-3 flex max-w-sm rounded-full bg-white/5 p-1 ring-1 ring-white/10 focus-within:ring-brand-3"
    >
      <input
        required
        type="email"
        placeholder="you@company.com"
        className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/40 focus:outline-none"
      />
      <button className="rounded-full bg-brand px-4 py-2 text-sm font-semibold hover:bg-brand-2">Subscribe</button>
    </form>
  );
}
