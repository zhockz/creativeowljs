"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { OwlMark } from "./Logo";
import { CameraSimple, Clock, Mail, Send } from "./Icons";
import { AUTORESPONSE, SITE } from "@/lib/site";

/**
 * Contact form.
 * Inquiries are sent to SITE.formEmail by FormSubmit (https://formsubmit.co), which also
 * emails the visitor an automatic thank-you (AUTORESPONSE). FormSubmit's auto-reply only
 * works with a normal form POST and its captcha on, so this is a regular <form>, not fetch().
 * First live submission: FormSubmit emails SITE.formEmail an activation link — click it once.
 */
export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");
  const [nextUrl, setNextUrl] = useState("");
  const [thanks, setThanks] = useState(false);

  // FormSubmit returns visitors to <page>#thank-you after sending
  useEffect(() => {
    const check = () => setThanks(window.location.hash === "#thank-you");
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    setError("");
    const form = e.currentTarget;
    if (!form.querySelector('input[name="services[]"]:checked')) {
      e.preventDefault();
      setError("Please choose at least one service you're interested in.");
      return;
    }
    if (window.location.protocol === "file:" || window.self !== window.top) {
      e.preventDefault();
      setError("Preview mode: the form sends emails once this site is live on your domain.");
      return;
    }
    // Set the return address synchronously so it is included in this submission.
    const url = window.location.href.split("#")[0] + "#thank-you";
    const input = form.querySelector<HTMLInputElement>('input[name="_next"]');
    if (input) input.value = url;
    setNextUrl(url);
  };

  return (
    <section className="contact" id="contact" style={{ background: "var(--bg2)", borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">Contact us</span>
          <h2>Let&apos;s create something <span className="red">unforgettable</span>.</h2>
          <p className="lead">Tell us about your project and we&apos;ll get back to you shortly with ideas and a free quote.</p>
          <div className="info">
            <a href={`mailto:${SITE.publicEmail}`}><span className="ic"><Mail /></span>{SITE.publicEmail}</a>
            <div><span className="ic"><Clock /></span>Quick, friendly replies</div>
            <div><span className="ic"><CameraSimple /></span>Photography · Videography · Web</div>
          </div>
        </div>

        <form ref={formRef} className="rv d1" action={`https://formsubmit.co/${SITE.formEmail}`} method="POST" onSubmit={onSubmit}>
          <input type="hidden" name="_subject" value="New inquiry from the Creative Owl website" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_next" value={nextUrl} readOnly />
          <input type="hidden" name="_autoresponse" value={AUTORESPONSE} />
          <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className="f"><label htmlFor="name">Full name *</label><input id="name" name="name" required placeholder="Juan Dela Cruz" /></div>
          <div className="f"><label htmlFor="email">Email *</label><input id="email" type="email" name="email" required placeholder="you@email.com" /></div>
          <div className="f"><label htmlFor="phone">Phone / WhatsApp</label><input id="phone" name="phone" placeholder={SITE.phonePlaceholder} /></div>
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
              <label><input type="checkbox" name="services[]" value="Photography" /><span>📷 Photography</span></label>
              <label><input type="checkbox" name="services[]" value="Videography" /><span>🎬 Videography</span></label>
              <label><input type="checkbox" name="services[]" value="Website Design & Development" /><span>💻 Website Design &amp; Dev</span></label>
            </div>
          </div>
          <div className="f full">
            <label htmlFor="message">Tell us about your project *</label>
            <textarea id="message" name="message" required placeholder="What do you need, when do you need it, and anything else we should know…" />
          </div>
          <div className={`msg warn${error ? " show" : ""}`} role="alert">{error}</div>
          <button className="btn btn-red" type="submit">Send inquiry <Send /></button>
          <p className="note">You&apos;ll get a confirmation email as soon as we receive your inquiry.</p>
        </form>
      </div>

      <div className={`thanks${thanks ? " show" : ""}`} role="dialog" aria-modal="true" aria-labelledby="thxT">
        <div className="box">
          <OwlMark />
          <h3 id="thxT">Thank you! 🦉</h3>
          <p>
            Your inquiry has been sent. We&apos;ve emailed you a confirmation, so check your inbox (and spam folder, just in case).
            We&apos;ll get back to you shortly.
          </p>
          <a href="#top" className="btn btn-red" onClick={() => setThanks(false)}>Back to site</a>
        </div>
      </div>
    </section>
  );
}
