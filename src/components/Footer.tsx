import Link from "next/link";
import { physioServices, site } from "@/lib/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us/", label: "About Us" },
  { href: "/services/", label: "Our Services" },
  { href: "/clinic-services/", label: "Clinic Services" },
  { href: "/home-physiotherapy/", label: "Home Physiotherapy" },
  { href: "/our-team/", label: "Our Team" },
  { href: "/caretaker-services/", label: "Caretaker Services" },
  { href: "/join-our-network/", label: "Join Our Network" },
  { href: "/hospital-partnership/", label: "Hospital Partnership" },
  { href: "/contact-us/", label: "Contact Us" },
];

const footerServices = [
  { label: "Neurological Rehabilitation", href: "/services/neurological-rehabilitation/" },
  { label: "Stroke & Paralysis Rehabilitation", href: "/services/stroke-paralysis-rehabilitation/" },
  { label: "Paediatric Physiotherapy", href: "/services/pediatric-physiotherapy/" },
  { label: "Geriatric Physiotherapy", href: "/services/geriatric-physiotherapy/" },
  { label: "Home Visit Physiotherapy", href: "/home-physiotherapy/" },
  { label: "TKR Rehabilitation", href: "/services/tkr-rehabilitation/" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--brand-deep)] text-white">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="inline-flex rounded-xl bg-white px-3 py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.logo}
              alt={`${site.legalName} logo`}
              width={200}
              height={100}
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="mt-3 text-sm font-medium text-white/80">{site.legalName}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            Supporting better movement, improved mobility and accessible
            rehabilitation care through clinic and home-visit physiotherapy
            services in Raipur.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-[0.12em] uppercase text-white/55">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-sm text-white/80 transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-[0.12em] uppercase text-white/55">
            Our Services
          </h3>
          <ul className="mt-4 space-y-2">
            {footerServices.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-white/80 transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services/" className="text-sm font-medium text-white">
                View all {physioServices.length} services →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-[0.12em] uppercase text-white/55">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li>
              <a href={site.phoneHref} className="transition hover:text-white">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="break-all transition hover:text-white">
                {site.email}
              </a>
            </li>
            <li>{site.location}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={site.phoneHref} className="btn btn-accent !min-h-10 !px-4 !text-sm">
              Call Now
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn !min-h-10 !border-white/25 !bg-white/10 !px-4 !text-sm !text-white hover:!bg-white/20"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-5 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.name}. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="/contact-us/" className="hover:text-white/80">
              Privacy Policy
            </Link>
            <Link href="/contact-us/" className="hover:text-white/80">
              Terms & Conditions
            </Link>
          </div>
        </div>
        <div id="disclaimer" className="container pb-8 text-xs leading-relaxed text-white/45">
          The information provided on this website is for general informational
          purposes only and does not replace professional medical consultation,
          diagnosis or treatment. Physiotherapy services and caretaker
          availability are subject to assessment, eligibility and confirmation.
        </div>
      </div>
    </footer>
  );
}
