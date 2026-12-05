import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { servicePages } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Physiotherapy Services in Raipur",
  description:
    "Explore physiotherapy and rehabilitation services at B.E.S.T Physiotherapy in Raipur, including stroke care, pain management, post-surgical rehab and home visits.",
};

export default function ServicesIndexPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 md:pt-32">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0a3f39_0%,#0f5c52_45%,#1f8a7a_100%)]" />
        <div className="container relative py-16 md:py-20">
          <p className="text-sm font-semibold tracking-[0.18em] text-[#d7efe9] uppercase">
            Our Care
          </p>
          <h1 className="display mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.2rem)] text-white">
            Physiotherapy Services in Raipur
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Comprehensive clinic and home-visit physiotherapy support for neurological, orthopedic,
            pediatric and geriatric rehabilitation needs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicePages.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[rgba(247,251,249,0.8)] transition hover:-translate-y-1 hover:border-[rgba(15,92,82,0.3)] hover:shadow-[0_16px_40px_rgba(20,36,33,0.08)]"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <h2 className="text-lg font-semibold text-[var(--brand-deep)]">{service.title}</h2>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {service.subtitle}
                </p>
                <span className="mt-4 inline-flex text-sm font-semibold text-[var(--brand)]">
                  Learn more →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="container mt-12 flex flex-wrap gap-3">
          <Link href="/#appointment" className="btn btn-primary">
            Book an Appointment
          </Link>
          <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-secondary">
            WhatsApp Us
          </a>
        </div>
      </section>
    </>
  );
}
