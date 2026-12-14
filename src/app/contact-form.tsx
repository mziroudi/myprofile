"use client";

import { useState } from "react";

type State = "idle" | "sending" | "sent" | "error";

export function ContactForm({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="cform cform--done" role="status">
        <p className="cform__ok">Message sent.</p>
        <p>Thanks. I read everything and usually reply within a couple of days.</p>
        <button type="button" className="cform__again" onClick={() => setState("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="cform" onSubmit={onSubmit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={120} />
      </label>
      <label>
        Your email
        <input name="email" type="email" autoComplete="email" required maxLength={200} />
      </label>
      <label>
        What do you need?
        <textarea name="message" rows={5} required maxLength={4000} />
      </label>
      {/* honeypot: real visitors never see or fill this */}
      <label className="cform__trap" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
      <p className="cform__err" role="alert" hidden={state !== "error"}>
        Your message didn’t send. Email me directly at <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </form>
  );
}
