"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sent" | "error";

export default function AppointmentForm() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const mobile = String(form.get("mobile") || "").trim();
    const age = String(form.get("age") || "").trim();
    const condition = String(form.get("condition") || "").trim();
    const type = String(form.get("type") || "").trim();
    const area = String(form.get("area") || "").trim();
    const date = String(form.get("date") || "").trim();
    const time = String(form.get("time") || "").trim();
    const message = String(form.get("message") || "").trim();

    if (!name || !mobile || !condition || !type || !area || !date || !time) {
      setStatus("error");
      return;
    }

    const text = [
      "New Physiotherapy Appointment Request",
      `Name: ${name}`,
      `Mobile: ${mobile}`,
      age ? `Age: ${age}` : null,
      `Condition: ${condition}`,
      `Appointment Type: ${type}`,
      `Area / Location: ${area}`,
      `Preferred Date: ${date}`,
      `Preferred Time: ${time}`,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${site.whatsappHref}?text=${encodeURIComponent(text)}`, "_blank");
    setStatus("sent");
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={onSubmit} className="panel rounded-[1.75rem] p-6 md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Patient Name" name="name" required placeholder="Full name" />
        <Field label="Mobile Number" name="mobile" required placeholder="+91 ..." />
        <Field label="Age (Optional)" name="age" placeholder="Age" />
        <Field
          label="Problem / Condition"
          name="condition"
          required
          placeholder="e.g. Back pain, stroke rehab"
        />
        <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
          Appointment Type
          <select
            name="type"
            required
            className="min-h-12 rounded-xl border border-[var(--line)] bg-white px-3 text-base font-normal outline-none transition focus:border-[var(--brand-soft)]"
            defaultValue=""
          >
            <option value="" disabled>
              Select type
            </option>
            <option value="Clinic Appointment">Clinic Appointment</option>
            <option value="Home Visit">Home Visit</option>
          </select>
        </label>
        <Field label="Area / Location" name="area" required placeholder="Your area in Raipur" />
        <Field label="Preferred Date" name="date" type="date" required />
        <Field label="Preferred Time" name="time" type="time" required />
        <label className="grid gap-2 text-sm font-medium text-[var(--ink)] md:col-span-2">
          Additional Message (Optional)
          <textarea
            name="message"
            rows={4}
            placeholder="Share any additional details"
            className="rounded-xl border border-[var(--line)] bg-white px-3 py-3 text-base font-normal outline-none transition focus:border-[var(--brand-soft)]"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="submit" className="btn btn-primary">
          Submit Appointment Request
        </button>
        <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-secondary">
          WhatsApp Booking
        </a>
        <a href={site.phoneHref} className="btn btn-accent">
          Call Now
        </a>
      </div>

      {status === "sent" && (
        <p className="mt-4 text-sm text-[var(--brand)]">
          Request prepared. Complete sending on WhatsApp so our team can confirm manually.
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 text-sm text-[var(--accent)]">
          Please fill all required fields before submitting.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  required,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="min-h-12 rounded-xl border border-[var(--line)] bg-white px-3 text-base font-normal outline-none transition focus:border-[var(--brand-soft)]"
      />
    </label>
  );
}
