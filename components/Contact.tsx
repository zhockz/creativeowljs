"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { OwlMark } from "./Logo";
import { ChatPhone, Facebook, Mail, PlayScreen, Send } from "./Icons";
import { SITE } from "@/lib/site";

type Status = "idle" | "sending" | "sent";

/**
 * Contact form. Sends in the background to /api/contact (app/api/contact/route.ts), which emails
 * the inquiry to Creative Owl and a thank-you to the customer, then shows a thank-you popup.
 */
type Intro = { eyebrow?: string; title?: string; highlight?: string; end?: string; lead?: string };

/** Intro text above the form. Each page passes its own; these are the homepage's. */
const HOME: Required<Intro> = {
  eyebrow: "Contact us",
  title: "Let's create something",
  highlight: "unforgettable",
  end: ".",
  lead: "Got an idea, a date or just a feeling? Tell us about it and we'll come back quickly with ideas and a free quote.",
};

export default function Contact(props: Intro) {
  const intro = { ...HOME, ...props };
  const formRef = useRef<HTMLFormElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openedAt = useRef(Date.now());
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [sentName, setSentName] = useState("");

  const closeModal = () => setStatus("idle");
  const sectionRef = useRef<HTMLElement>(null);

  // Slide-in on scroll for this section's .rv blocks, so the form also animates on the
  // portfolio and packages pages (the homepage's ClientEffects does the same; adding "on" twice is harmless).
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".rv");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Popup: focus the close button, close on Escape, lock page scroll while open
  useEffect(() => {
    if (status !== "sent") return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeModal();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [status]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setError("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const services = fd.getAll("services").map(String);
    if (!services.length) {
      setError("Please choose at least one service you're interested in.");
      return;
    }

    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      budget: fd.get("budget"),
      services,
      message: fd.get("message"),
      website: fd.get("website"), // hidden spam trap
      elapsed: Date.now() - openedAt.current,
    };

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: { ok?: boolean; error?: string } = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Sorry, your message couldn't be sent. Please try again.");
      setSentName(String(payload.name || "").trim().split(" ")[0]);
      form.reset();
      openedAt.current = Date.now();
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setError(
        (err instanceof Error && err.message !== "Failed to fetch" ? err.message : "Couldn't reach our server. Please check your connection and try again.") +
          ` You can also email us at ${SITE.publicEmail}.`,
      );
    }
  };

  const sending = status === "sending";

  return (
    <section ref={sectionRef} className="contact" id="contact" style={{ background: "var(--bg2)", borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">{intro.eyebrow}</span>
          <h2>{intro.title} <span className="red">{intro.highlight}</span>{intro.end}</h2>
          <p className="lead">{intro.lead}</p>
          <div className="info">
            <a href={`mailto:${SITE.publicEmail}`}><span className="ic"><Mail /></span>{SITE.publicEmail}</a>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">
              <span className="ic"><ChatPhone /></span>WhatsApp: {SITE.whatsappDisplay}
            </a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer">
              <span className="ic"><Facebook /></span>facebook.com/CreativeOwl
            </a>
            <a href={SITE.youtube} target="_blank" rel="noopener noreferrer">
              <span className="ic"><PlayScreen /></span>YouTube: @CreativeOwlPH
            </a>
          </div>
        </div>

        <form ref={formRef} className="rv d1" onSubmit={onSubmit} noValidate={false} aria-busy={sending}>
          {/* Spam trap: hidden from people, bots fill it in */}
          <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className="f"><label htmlFor="name">Full name *</label><input id="name" name="name" required maxLength={100} placeholder="Juan Dela Cruz" /></div>
          <div className="f"><label htmlFor="email">Email *</label><input id="email" type="email" name="email" required maxLength={200} placeholder="you@email.com" /></div>
          <div className="f"><label htmlFor="phone">Phone / WhatsApp</label><input id="phone" name="phone" type="tel" maxLength={40} placeholder={SITE.phonePlaceholder} /></div>
          <div className="f">
            <label htmlFor="budget">Budget</label>
            <select id="budget" name="budget" defaultValue="Not sure yet">
              <option value="Not sure yet">Not sure yet</option>
              <option>Under $500</option>
              <option>$500 – $1,500</option>
              <option>$1,500 – $5,000</option>
              <option>$5,000+</option>
            </select>
          </div>
          <div className="f full">
            <label>I&apos;m interested in *</label>
            <div className="pills">
              <label><input type="checkbox" name="services" value="Photography" /><span>📷 Photography</span></label>
              <label><input type="checkbox" name="services" value="Videography" /><span>🎬 Videography</span></label>
              <label><input type="checkbox" name="services" value="Website Design & Development" /><span>💻 Website Design &amp; Dev</span></label>
            </div>
          </div>
          <div className="f full">
            <label htmlFor="message">Tell us about your project *</label>
            <textarea id="message" name="message" required maxLength={5000} placeholder="What do you need, when do you need it, and anything else we should know…" />
          </div>
          <div className={`msg warn${error ? " show" : ""}`} role="alert">{error}</div>
          <button className="btn btn-red" type="submit" disabled={sending}>
            {sending ? (<><span className="spinner" aria-hidden="true" />Sending…</>) : (<>Send inquiry <Send /></>)}
          </button>
          <p className="note">You&apos;ll get a confirmation email as soon as we receive your inquiry.</p>
        </form>
      </div>

      <div
        className={`thanks${status === "sent" ? " show" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="thxT"
        aria-hidden={status !== "sent"}
        onClick={(e) => e.target === e.currentTarget && closeModal()}
      >
        <div className="box">
          <OwlMark />
          <h3 id="thxT">Thank you{sentName ? `, ${sentName}` : ""}! 🦉</h3>
          <p>
            Your inquiry has been sent. We&apos;ve emailed you a confirmation, so check your inbox (and spam folder, just in case).
            We&apos;ll get back to you shortly.
          </p>
          <button ref={closeRef} type="button" className="btn btn-red" onClick={closeModal}>Back to site</button>
        </div>
      </div>
    </section>
  );
}
