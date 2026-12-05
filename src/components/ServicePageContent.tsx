import Image from "next/image";
import Link from "next/link";
import type { ServicePage } from "@/lib/services";
import { servicePages } from "@/lib/services";
import { site } from "@/lib/site";

export default function ServicePageContent({ service }: { service: ServicePage }) {
  const related = servicePages
    .filter((item) => item.slug !== service.slug)
    .slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden pt-28 md:pt-32">
        <div className="absolute inset-0">
          <Image
            src={service.image}
            alt={service.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(10,63,57,0.88)_0%,rgba(10,63,57,0.62)_50%,rgba(10,63,57,0.4)_100%)]" />
        </div>
        <div className="container relative py-16 md:py-20">
          <p className="text-sm font-semibold tracking-[0.18em] text-[#d7efe9] uppercase">
            Physiotherapy Service
          </p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] text-white">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85 md:text-xl">{service.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="btn btn-primary">
              {service.ctaLabel}
            </a>
            <a href={site.phoneHref} className="btn btn-accent">
              Call {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary !border-white/30 !bg-white/10 !text-white"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-10">
            <div className="space-y-4">
              {service.intro.map((paragraph) => (
                <p key={paragraph} className="text-[1.05rem] leading-relaxed text-[var(--ink-soft)]">
                  {paragraph}
                </p>
              ))}
            </div>

            {service.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="display text-[clamp(1.7rem,3vw,2.4rem)] text-[var(--brand-deep)]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="leading-relaxed text-[var(--ink-soft)]">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.items.length > 0 && (
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[rgba(247,251,249,0.75)] px-4 py-3 text-sm text-[var(--ink)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-soft)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {service.faqs.length > 0 && (
              <div>
                <h2 className="display text-[clamp(1.7rem,3vw,2.4rem)] text-[var(--brand-deep)]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5 space-y-3">
                  {service.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="panel group rounded-2xl px-5 py-4 open:shadow-[0_10px_28px_rgba(20,36,33,0.06)]"
                    >
                      <summary className="cursor-pointer list-none font-semibold text-[var(--ink)] marker:content-none">
                        <span className="flex items-start justify-between gap-4">
                          {faq.question}
                          <span className="text-[var(--brand-soft)] transition group-open:rotate-45">+</span>
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div id="book" className="panel rounded-[1.5rem] p-6">
              <h3 className="display text-2xl text-[var(--brand-deep)]">Need Physiotherapy Support?</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                Take the first step towards better movement and improved physical function. We welcome
                enquiries for clinic appointments and home-visit physiotherapy in Raipur.
              </p>
              <div className="mt-5 grid gap-2">
                <Link href="/#appointment" className="btn btn-primary w-full">
                  Book an Appointment
                </Link>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary w-full"
                >
                  WhatsApp Us
                </a>
                <a href={site.phoneHref} className="btn btn-accent w-full">
                  Call Now – {site.phone}
                </a>
              </div>
              <div className="mt-5 border-t border-[var(--line)] pt-4 text-sm text-[var(--ink-soft)]">
                <p className="font-medium text-[var(--ink)]">{site.name}</p>
                <p className="mt-1">{site.location}</p>
                <p className="mt-1">
                  <a href={site.phoneHref}>{site.phone}</a>
                </p>
                <p className="mt-1 break-all">
                  <a href={site.emailHref}>{site.email}</a>
                </p>
              </div>
            </div>

            <div className="panel rounded-[1.5rem] p-6">
              <h3 className="font-semibold text-[var(--brand-deep)]">Related Services</h3>
              <ul className="mt-4 space-y-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="text-sm text-[var(--ink-soft)] transition hover:text-[var(--brand)]"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/services" className="text-sm font-medium text-[var(--brand)]">
                    View all services →
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="overflow-hidden rounded-[2rem] bg-[var(--brand-deep)] px-6 py-10 text-white md:px-10">
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Need Physiotherapy Support?</h2>
            <p className="mt-3 max-w-2xl text-white/75">
              At {site.name}, we welcome enquiries for clinic appointments and home-visit physiotherapy
              services in Raipur. Contact our team to discuss your condition and appointment
              requirements.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/#appointment" className="btn btn-primary">
                Book an Appointment
              </Link>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn !border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
              >
                WhatsApp Us
              </a>
              <a href={site.phoneHref} className="btn btn-accent">
                Call Now – {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
