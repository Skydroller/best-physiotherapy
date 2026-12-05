"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export default function EnquiryForm({
  title = "Send an Enquiry",
  subject = "Website Enquiry",
}: {
  title?: string;
  subject?: string;
}) {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const mobile = String(form.get("mobile") || "").trim();
    const message = String(form.get("message") || "").trim();

    const text = [`${subject}`, `Name: ${name}`, `Mobile: ${mobile}`, `Message: ${message}`].join(
      "\n",
    );

    window.open(`${site.whatsappHref}?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={onSubmit} className="panel rounded-[1.5rem] p-6">
      <h3 className="display text-2xl text-[var(--brand-deep)]">{title}</h3>
      <div className="mt-4 grid gap-3">
        <input
          name="name"
          required
          placeholder="Your name"
          className="min-h-12 rounded-xl border border-[var(--line)] bg-white px-3 outline-none focus:border-[var(--brand-soft)]"
        />
        <input
          name="mobile"
          required
          placeholder="Mobile number"
          className="min-h-12 rounded-xl border border-[var(--line)] bg-white px-3 outline-none focus:border-[var(--brand-soft)]"
        />
        <textarea
          name="message"
          required
          rows={4}
          placeholder="How can we help?"
          className="rounded-xl border border-[var(--line)] bg-white px-3 py-3 outline-none focus:border-[var(--brand-soft)]"
        />
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          Send Enquiry
        </button>
        {sent && (
          <p className="text-sm text-[var(--brand)]">
            Enquiry prepared. Finish sending on WhatsApp for our team to respond.
          </p>
        )}
      </div>
    </form>
  );
}
