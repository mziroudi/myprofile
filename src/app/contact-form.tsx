"use client";

import { useState } from "react";

type State = "idle" | "sending" | "sent" | "error";

// A message card in the same language as the inspector panels: grey labels, boxed fields, one blue action.
export function ContactForm({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");
  const [who, setWho] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setWho(String(data.name ?? "").split(" ")[0]);
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="msg msg--done" role="status">
        <svg className="msg__check" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="22" />
          <path d="M14 25l7 7 13-15" />
        </svg>
        <p className="msg__title">Message sent</p>
        <p className="msg__text">Thanks{who ? `, ${who}` : ""}. Your message is in my inbox.</p>
        <button type="button" className="msg__link" onClick={() => setState("idle")}>Send another</button>
      </div>
    );
  }

  return (
    <form className="msg" onSubmit={onSubmit}>
      <div className="msg__head">
        <span className="msg__tag">Mouad</span>
        <p>New message to Mouad</p>
      </div>

      <div className="msg__row">
        <label>
          <span>Name</span>
          <input name="name" autoComplete="name" placeholder="Your name" required maxLength={120} />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={200} />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" rows={5} placeholder="What are you building, and when do you need it?" required maxLength={4000} />
      </label>

      {/* honeypot: real visitors never see or fill this */}
      <label className="msg__trap" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>

      <button className="msg__send" type="submit" disabled={state === "sending"}>
        {state === "sending" ? (
          <><i className="msg__spin" aria-hidden="true" />Sending</>
        ) : (
          <>
            Send message
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 8l12-5.5L10.5 14 8 9z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
          </>
        )}
      </button>

      <p className="msg__err" role="alert" hidden={state !== "error"}>
        That didn’t send. Email me directly at <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </form>
  );
}
