import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import { images, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact B.E.S.T Physiotherapy and Rehabilitation Center | Raipur",
  description:
    "Contact B.E.S.T Physiotherapy and Rehabilitation Center in Raipur for clinic appointments, home physiotherapy, caretaker enquiries and partnerships.",
};

const faqs = [
  {
    question: "How can I book a physiotherapy appointment?",
    answer:
      "Call +91 9685829855 or submit an appointment enquiry through our website.",
  },
  {
    question: "Do you provide home physiotherapy?",
    answer:
      "You can enquire about home visit physiotherapy in Raipur. Availability depends on location and therapist scheduling.",
  },
  {
    question: "How can I enquire about caretaker services?",
    answer: "Visit our Caretaker Services page and submit the Caretaker Request Form.",
  },
  {
    question: "How can a physiotherapist join your network?",
    answer: "Visit the Join B.E.S.T Network page and complete the registration form.",
  },
  {
    question: "How can hospitals discuss partnerships?",
    answer:
      "Hospitals and healthcare institutions can use the Hospital Partnership page to submit their requirements.",
  },
];

export default function ContactUsPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 md:pt-32">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images.consultation}
            alt="Contact B.E.S.T Physiotherapy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(22,22,24,0.88)_0%,rgba(22,22,24,0.62)_55%,rgba(22,22,24,0.4)_100%)]" />
        </div>
        <div className="container relative py-16 md:py-20">
          <p className="text-sm font-semibold tracking-[0.18em] text-[#ffb3b3] uppercase">
            Contact Us
          </p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.2rem,5vw,4rem)] text-white">
            Get in Touch With B.E.S.T
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85 md:text-xl">
            We are here to help you with your physiotherapy and rehabilitation enquiries.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/75">
            Whether you are looking for physiotherapy treatment, home visit services, caretaker
            assistance or a professional partnership, our team is available to discuss your
            requirements.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.phoneHref} className="btn btn-accent">
              Call Now
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary !border-white/30 !bg-white/10 !text-white"
            >
              WhatsApp Us
            </a>
            <a href="#enquire" className="btn btn-primary">
              Send an Enquiry
            </a>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="panel rounded-[1.5rem] p-6">
              <h2 className="display text-3xl text-[var(--brand-deep)]">Contact Information</h2>
              <p className="mt-2 font-medium text-[var(--ink)]">{site.name}</p>
              <ul className="mt-5 space-y-3 text-[var(--ink-soft)]">
                <li>
                  Phone:{" "}
                  <a href={site.phoneHref} className="font-medium text-[var(--ink)]">
                    {site.phone}
                  </a>
                </li>
                <li>
                  Email:{" "}
                  <a href={site.emailHref} className="break-all font-medium text-[var(--ink)]">
                    {site.email}
                  </a>
                </li>
                <li>Address: {site.location}</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={site.phoneHref} className="btn btn-accent">
                  Call Now
                </a>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  WhatsApp Us
                </a>
                <a
                  href={site.googleMaps}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Google Maps
                </a>
              </div>
            </div>

            <div className="panel rounded-[1.5rem] p-6">
              <h3 className="font-semibold text-[var(--brand-deep)]">Business Hours</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                {site.hours}
              </p>
              <p className="mt-3 text-xs text-[var(--ink-soft)]">{site.hoursNote}</p>
            </div>

            <div className="panel rounded-[1.5rem] p-6">
              <h3 className="font-semibold text-[var(--brand-deep)]">Quick Links</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link href="/home-physiotherapy/" className="text-[var(--brand)]">
                    Home Physiotherapy
                  </Link>
                </li>
                <li>
                  <Link href="/caretaker-services/" className="text-[var(--brand)]">
                    Caretaker Services
                  </Link>
                </li>
                <li>
                  <Link href="/join-our-network/" className="text-[var(--brand)]">
                    Join Our Network
                  </Link>
                </li>
                <li>
                  <Link href="/hospital-partnership/" className="text-[var(--brand)]">
                    Hospital Partnership
                  </Link>
                </li>
                <li>
                  <Link href="/services/" className="text-[var(--brand)]">
                    All Physiotherapy Services
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <EnquiryForm variant="contact" />

            <div className="overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white">
              <div className="border-b border-[var(--line)] px-5 py-4">
                <h2 className="font-semibold text-[var(--brand-deep)]">Visit Our Center</h2>
                <p className="mt-1 text-sm text-[var(--ink-soft)]">{site.location}</p>
                <a
                  href={site.googleMaps}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex text-sm font-semibold text-[var(--accent)]"
                >
                  Open Google Business Profile →
                </a>
              </div>
              <iframe
                title="B.E.S.T Physiotherapy location map"
                src={site.mapsEmbed}
                className="h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[images.clinic, images.equipment, images.consultation].map((src) => (
                <div
                  key={src}
                  className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] border border-[var(--line)] bg-white"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="B.E.S.T Physiotherapy clinic" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <h2 className="display text-[clamp(1.8rem,3vw,2.6rem)] text-[var(--brand-deep)]">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="panel group rounded-2xl px-5 py-4 open:shadow-[0_10px_28px_rgba(20,36,33,0.06)]"
              >
                <summary className="cursor-pointer list-none font-semibold text-[var(--ink)]">
                  <span className="flex items-start justify-between gap-4">
                    {faq.question}
                    <span className="text-[var(--brand-soft)] transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-[1.75rem] bg-[var(--brand-deep)] px-6 py-8 text-white md:px-8">
            <h2 className="display text-[clamp(1.6rem,3vw,2.3rem)]">Have Questions? Let&apos;s Talk.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
              Contact our team for information about physiotherapy, rehabilitation and other
              services.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="btn btn-accent">
                Call {site.phone}
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn !border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
