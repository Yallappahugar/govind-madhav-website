"use client";

import type { FormEvent } from "react";

const FOUNDATION_EMAIL = "info@govindmadhavsewa.org";

const inputClass =
  "w-full px-4 py-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none";
const labelClass = "block text-sm font-medium text-green-700 mb-2";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const body = `${message}\n\n--\nName: ${name}\nEmail: ${email}`;
    const params = new URLSearchParams({
      subject: subject || "Enquiry from website",
      body,
    });

    window.location.href = `mailto:${FOUNDATION_EMAIL}?${params
      .toString()
      .replace(/\+/g, "%20")}`;
  }

  return (
    <form className="max-w-md space-y-4" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="contact-name" className={labelClass}>
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          className={inputClass}
          required
        />
      </div>
      <div>
        <label htmlFor="contact-email" className={labelClass}>
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="your@email.com"
          className={inputClass}
          required
        />
      </div>
      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="How can we help?"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Share your message or enquiry here..."
          className={`${inputClass} resize-none`}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary w-full">
        Send Message
      </button>
      <p className="text-sm text-green-600">
        This opens your email app with the message addressed to {FOUNDATION_EMAIL}.
      </p>
    </form>
  );
}
