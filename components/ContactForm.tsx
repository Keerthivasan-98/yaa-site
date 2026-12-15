"use client";

import { useState, type FormEvent } from "react";
import Icon from "./Icon";
import { EMAIL, SERVICES } from "@/lib/site";

/** Contact form: opens the visitor's mail client (the site has no backend). */
export default function ContactForm() {
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const d = new FormData(form);
    const body =
      "Name: " + d.get("name") + "\nEmail: " + d.get("email") + "\nPhone: " + (d.get("phone") || "-") +
      "\nService: " + (d.get("service") || "-") + "\n\n" + d.get("message");
    window.location.href =
      `mailto:${EMAIL}?subject=` + encodeURIComponent(String(d.get("subject"))) + "&body=" + encodeURIComponent(body);
    setStatus("Thanks! Your email app should open now — just hit send.");
  }

  return (
    <form id="contact-form" noValidate onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field"><label htmlFor="f-name">Name <em>*</em></label><input id="f-name" name="name" required autoComplete="name" placeholder="Your full name" /></div>
        <div className="field"><label htmlFor="f-email">Email <em>*</em></label><input id="f-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></div>
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 ..." /></div>
        <div className="field">
          <label htmlFor="f-service">Service</label>
          <select id="f-service" name="service" defaultValue="">
            <option value="">Select a service</option>
            {SERVICES.map((s) => <option key={s.id}>{s.name}</option>)}
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className="field"><label htmlFor="f-subject">Subject <em>*</em></label><input id="f-subject" name="subject" required placeholder="How can we help?" /></div>
      <div className="field"><label htmlFor="f-message">Message <em>*</em></label><textarea id="f-message" name="message" required placeholder="Tell us about your project..."></textarea></div>
      <button type="submit" className="btn btn-primary">Send Message <Icon name="arrow" /></button>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
