"use client";

import { openMail } from "@/lib/mailto";

export function NewsletterForm() {
  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        openMail("Newsletter subscription", { Email: String(data.get("newsletter-email") ?? "") });
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="newsletter-email"
        type="email"
        required
        placeholder="you@example.com"
        className="w-full rounded-full border border-ink-foreground/20 bg-ink-foreground/5 px-4 py-3 text-sm text-ink-foreground placeholder:text-ink-foreground/50 focus:border-primary focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
      >
        Subscribe
      </button>
    </form>
  );
}
