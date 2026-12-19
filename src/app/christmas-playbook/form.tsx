"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

const inputClass =
  "h-12 w-full min-w-0 rounded-xl border border-silver/25 bg-navy px-4 font-body text-base text-white outline-none placeholder:text-silver-muted focus:border-vivid-blue focus:ring-2 focus:ring-vivid-blue/40 sm:h-13";

export function PlaybookForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    if (!name || !/\p{L}/u.test(name) || /[<>]/.test(name)) {
      setError("Please enter your name.");
      return;
    }
    const email = String(data.get("email")).trim();
    const src = new URLSearchParams(window.location.search).get("src");
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/christmas-playbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          website: data.get("website"),
          ...(src ? { src } : {}),
        }),
        signal: AbortSignal.timeout(30000),
      });
      if (response.ok) setSent(email);
      else if (response.status === 400)
        setError("Check your name and email address and try again.");
      else if (response.status === 429)
        setError("Too many requests. Please try again later.");
      else throw new Error();
    } catch {
      setError(
        "I couldn’t confirm delivery. Try again or email oleg@boldane.com.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-xl border border-hairline bg-navy-raised p-4 text-center [color-scheme:dark] min-[375px]:py-5 sm:p-9">
      {sent ? (
        <div role="status">
          <h2 className="text-metallic font-display text-2xl font-semibold">
            Check your inbox
          </h2>
          <p className="mb-6 mt-3 leading-relaxed text-silver [overflow-wrap:anywhere]">
            I sent the PDF to <strong>{sent}</strong>. Check spam or Promotions
            if you don&rsquo;t see it.
          </p>
          <Button
            type="button"
            size="lg"
            className="w-full cursor-pointer"
            onClick={() => setSent("")}
          >
            Use another email
          </Button>
        </div>
      ) : (
        <>
          <h2 className="text-metallic font-display text-[1.375rem] font-semibold leading-tight tracking-tight sm:text-3xl">
            Get the playbook for free
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-silver-muted">
            Enter your name and email and I&rsquo;ll send you the PDF.
          </p>
          <form onSubmit={submit} className="mt-4 grid grid-cols-1 gap-3 sm:mt-7">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              hidden
              aria-hidden
            />
            <input
              className={inputClass}
              type="text"
              id="name"
              name="name"
              aria-label="Name"
              placeholder="Name"
              required
              autoComplete="name"
              maxLength={80}
            />
            <input
              className={inputClass}
              type="email"
              id="email"
              name="email"
              aria-label="Email"
              placeholder="Email"
              required
              autoComplete="email"
              maxLength={254}
            />
            <Button
              type="submit"
              size="lg"
              className="mt-1 h-12 w-full cursor-pointer sm:h-13"
              disabled={busy}
            >
              {busy ? "Sending…" : "Send me the PDF"}
            </Button>
            {error && (
              <p role="alert" className="text-sm text-red-200">
                {error}
              </p>
            )}
          </form>
        </>
      )}
    </section>
  );
}
