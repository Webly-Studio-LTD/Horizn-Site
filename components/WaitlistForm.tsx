"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

interface Props {
  source?: string;
  size?: "lg" | "md";
  className?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function WaitlistForm({
  source = "hero",
  size = "lg",
  className = "",
}: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        setMessage(data.message ?? "You're on the list!");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.message ?? "Something went wrong. Try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  const isLg = size === "lg";

  if (status === "success") {
    return (
      <div className={`w-full max-w-xl mx-auto text-center ${className}`}>
        <p className="text-accent font-semibold mb-4 text-sm">
          {message || "You're on the list!"}
        </p>
        <p className="text-text-muted text-sm">
          We'll email you as soon as Horizn lands on Android.
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      <form
        onSubmit={onSubmit}
        className="flex flex-col sm:flex-row items-stretch gap-2 sm:gap-0 w-full max-w-xl mx-auto"
        aria-label="Join the Horizn waitlist"
      >
        <label htmlFor={`email-${source}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${source}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setMessage("");
            }
          }}
          disabled={status === "loading"}
          className={`flex-1 min-w-0 bg-white/[0.04] border border-white/10 text-text placeholder:text-text-muted/70
            ${isLg ? "h-14 px-5 text-base" : "h-12 px-4 text-sm"}
            rounded-full sm:rounded-r-none sm:rounded-l-full
            focus:outline-none focus:ring-2 focus:ring-accent/60 focus:border-accent/40
            transition disabled:opacity-60`}
          required
          aria-invalid={status === "error"}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={`cta-glow inline-flex items-center justify-center font-semibold whitespace-nowrap
            bg-accent hover:bg-accent-hover text-black
            ${isLg ? "h-14 px-7 text-base" : "h-12 px-6 text-sm"}
            rounded-full sm:rounded-l-none sm:rounded-r-full
            transition transform hover:scale-[1.02] active:scale-[0.99]
            disabled:opacity-70 disabled:cursor-not-allowed`}
        >
          {status === "loading" ? (
            <span className="inline-flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              Joining…
            </span>
          ) : (
            "Join the Waitlist"
          )}
        </button>
      </form>

      <div
        role="status"
        aria-live="polite"
        className={`min-h-[1.5rem] mt-3 text-sm text-center transition-opacity ${
          message ? "opacity-100" : "opacity-0"
        } ${status === "error" ? "text-red-400" : "text-text-muted"}`}
      >
        {message || " "}
      </div>
    </div>
  );
}
