"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

const enquiryTypes = [
  "Clinic Appointment",
  "Home Physiotherapy",
  "Caretaker Requirement",
  "Caretaker Job Application",
  "Physiotherapist Registration",
  "Hospital Partnership",
  "General Enquiry",
];

type FormVariant =
  | "home"
  | "contact"
  | "caretaker-request"
  | "caretaker-job"
  | "network"
  | "partnership";

const config: Record<
  FormVariant,
  { title: string; subject: string; anchor: string; showType?: boolean; typeDefault?: string }
> = {
  home: {
    title: "Home Visit Enquiry",
    subject: "Home Physiotherapy Enquiry",
    anchor: "enquire",
    typeDefault: "Home Physiotherapy",
  },
  contact: {
    title: "Send Us an Enquiry",
    subject: "B.E.S.T Contact Enquiry",
    anchor: "enquire",
    showType: true,
  },
  "caretaker-request": {
    title: "Request a Caretaker",
    subject: "Caretaker Request",
    anchor: "request",
    typeDefault: "Caretaker Requirement",
  },
  "caretaker-job": {
    title: "Apply for Caretaker Work",
    subject: "Caretaker Job Application",
    anchor: "job",
    typeDefault: "Caretaker Job Application",
  },
  network: {
    title: "Register as a Physiotherapist",
    subject: "Physiotherapist Network Registration",
    anchor: "register",
    typeDefault: "Physiotherapist Registration",
  },
  partnership: {
    title: "Submit Partnership Enquiry",
    subject: "Hospital Partnership Enquiry",
    anchor: "enquire",
    typeDefault: "Hospital Partnership",
  },
};

export default function EnquiryForm({
  title,
  subject = "Website Enquiry",
  variant,
}: {
  title?: string;
  subject?: string;
  variant?: FormVariant;
}) {
  const [sent, setSent] = useState(false);
  const settings = variant ? config[variant] : null;
  const formTitle = title || settings?.title || "Send an Enquiry";
  const formSubject = settings?.subject || subject;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const mobile = String(form.get("mobile") || "").trim();
    const email = String(form.get("email") || "").trim();
    const type = String(form.get("type") || settings?.typeDefault || "General Enquiry").trim();
    const message = String(form.get("message") || "").trim();

    const text = [
      formSubject,
      `Name: ${name}`,
      `Mobile: ${mobile}`,
      email ? `Email: ${email}` : null,
      `Enquiry Type: ${type}`,
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${site.whatsappHref}?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <form
      id={settings?.anchor}
      onSubmit={onSubmit}
      className="panel scroll-mt-28 rounded-[1.5rem] p-6"
    >
      <h3 className="display text-2xl text-[var(--brand-deep)]">{formTitle}</h3>
      <div className="mt-4 grid gap-3">
        <input
          name="name"
          required
          placeholder="Full name"
          className="min-h-12 rounded-xl border border-[var(--line)] bg-white px-3 outline-none focus:border-[var(--brand-soft)]"
        />
        <input
          name="mobile"
          required
          placeholder="Mobile number"
          className="min-h-12 rounded-xl border border-[var(--line)] bg-white px-3 outline-none focus:border-[var(--brand-soft)]"
        />
        <input
          name="email"
          type="email"
          placeholder="Email address (optional)"
          className="min-h-12 rounded-xl border border-[var(--line)] bg-white px-3 outline-none focus:border-[var(--brand-soft)]"
        />
        {settings?.showType ? (
          <select
            name="type"
            required
            defaultValue=""
            className="min-h-12 rounded-xl border border-[var(--line)] bg-white px-3 outline-none focus:border-[var(--brand-soft)]"
          >
            <option value="" disabled>
              Enquiry type
            </option>
            {enquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        ) : (
          <input type="hidden" name="type" value={settings?.typeDefault || "General Enquiry"} />
        )}
        <textarea
          name="message"
          required
          rows={4}
          placeholder={
            variant === "network"
              ? "Share qualifications, experience, specialization and preferred locations"
              : variant === "partnership"
                ? "Share institution details, staffing needs and duty schedule"
                : variant === "caretaker-request"
                  ? "Describe care requirements, location and preferred schedule"
                  : variant === "caretaker-job"
                    ? "Share experience, skills and availability"
                    : "How can we help?"
          }
          className="rounded-xl border border-[var(--line)] bg-white px-3 py-3 outline-none focus:border-[var(--brand-soft)]"
        />
        <label className="flex items-start gap-2 text-sm text-[var(--ink-soft)]">
          <input type="checkbox" required className="mt-1" />
          <span>I consent to be contacted by B.E.S.T regarding this enquiry.</span>
        </label>
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          Submit Enquiry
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
