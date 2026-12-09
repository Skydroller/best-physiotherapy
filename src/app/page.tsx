import Image from "next/image";
import Link from "next/link";
import AppointmentForm from "@/components/AppointmentForm";
import EnquiryForm from "@/components/EnquiryForm";
import {
  clinicPhotos,
  featuredServices,
  homeVisitServices,
  images,
  site,
  testimonials,
  whyChoose,
} from "@/lib/site";

export default function Home() {
  return (
    <>
      <section id="home" className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={images.hero}
            alt="Physiotherapist guiding patient through rehabilitation"
            fill
            priority
            className="hero-media object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(22,22,24,0.88)_0%,rgba(22,22,24,0.62)_48%,rgba(22,22,24,0.35)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(230,0,0,0.22),transparent_42%)]" />
        </div>

        <div className="container relative flex min-h-[100svh] flex-col justify-end pb-16 pt-28 md:justify-center md:pb-24 md:pt-32">
          <div className="max-w-3xl text-white">
            <h1 className="reveal display text-[clamp(2.4rem,7vw,4.6rem)] text-white">
              {site.headline}
            </h1>
            <p className="reveal reveal-delay-1 mt-5 max-w-2xl text-lg leading-relaxed text-white/88 md:text-xl">
              {site.subheadline}
            </p>
            <p className="reveal reveal-delay-2 mt-4 text-base font-medium tracking-wide text-[#ffb3b3] md:text-lg">
              {site.tagline}
            </p>
            <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#appointment" className="btn btn-primary">
                Book Clinic Appointment
              </a>
              <Link
                href="/home-physiotherapy/"
                className="btn btn-secondary !border-white/35 !bg-white/15 !text-white hover:!bg-white/25"
              >
                Book Home Visit
              </Link>
              <a href={site.phoneHref} className="btn btn-accent">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">Introduction</p>
            <h2 className="display text-[clamp(2rem,4vw,3.4rem)] text-[var(--brand-deep)]">
              About {site.shortName}
            </h2>
            <p className="mt-3 text-xl text-[var(--ink-soft)]">
              Helping You Move Better, Live Better.
            </p>
            <div className="mt-6 space-y-4 text-[var(--ink-soft)] leading-relaxed">
              <p>
                {site.name} is a physiotherapy and rehabilitation care center in
                Raipur, Chhattisgarh, dedicated to improving mobility, managing
                pain, rebuilding strength and supporting physical independence.
              </p>
              <p>
                Whether you need clinic-based treatment or physiotherapy at home,
                our team focuses on understanding your condition and guiding a
                clear rehabilitation journey.
              </p>
              <p>
                From neurological and orthopaedic care to paediatric,
                post-surgical and geriatric physiotherapy, we aim to make
                professional rehabilitation accessible for individuals and
                families across Raipur.
              </p>
            </div>
            <Link href="/about-us/" className="btn btn-primary mt-8">
              Learn More About Us
            </Link>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-[var(--line)] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.about}
              alt="B.E.S.T Physiotherapy treatment room in Raipur"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="care-options" className="section-tight">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">Care Options</p>
            <h2 className="display text-[clamp(2rem,4vw,3.3rem)] text-[var(--brand-deep)]">
              Clinic and Home Visit Services
            </h2>
            <p className="lead mt-4">
              Choose the setting that suits your recovery needs — professional
              clinic care or convenient physiotherapy at home.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="panel overflow-hidden rounded-[1.75rem]">
              <div className="relative h-52">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images.clinic}
                  alt="Clinic physiotherapy treatment room"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[var(--brand-deep)]">
                  Clinic Physiotherapy
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                  Assessment-based physiotherapy and rehabilitation at our
                  centre for pain management, mobility training and recovery
                  support.
                </p>
                <a href="#appointment" className="btn btn-primary mt-6 !min-h-11">
                  Book Clinic Appointment
                </a>
              </div>
            </div>

            <div className="panel overflow-hidden rounded-[1.75rem]">
              <div className="relative h-52">
                <Image
                  src={images.homeVisit}
                  alt="Home physiotherapy visit for recovery support"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[var(--brand-deep)]">
                  Home Visit Physiotherapy
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                  Professional home care for neurological, orthopaedic, elderly
                  and post-operative patients who prefer treatment at home.
                </p>
                <ul className="mt-4 space-y-1.5 text-sm text-[var(--ink-soft)]">
                  {homeVisitServices.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/home-physiotherapy/" className="btn btn-secondary mt-6 !min-h-11">
                  Book Home Visit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="clinic-photos" className="section">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">Our Clinic</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              Inside B.E.S.T Physiotherapy
            </h2>
            <p className="lead mt-4">
              A look at our treatment rooms, consultation space and therapy
              equipment at Sector 3, Jagriti Nagar, Devendra Nagar, Raipur.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {clinicPhotos.map((photo) => (
              <div
                key={photo.src}
                className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={site.googleMaps}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              View on Google Maps
            </a>
            <Link href="/clinic-services/" className="btn btn-secondary">
              Clinic Services
            </Link>
          </div>
        </div>
      </section>

      <section id="services" className="section-tight">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">Featured Treatments</p>
            <h2 className="display text-[clamp(2rem,4vw,3.3rem)] text-[var(--brand-deep)]">
              Featured Treatment Services
            </h2>
            <p className="lead mt-4">
              Explore key physiotherapy and rehabilitation services designed for
              different ages, conditions and recovery goals.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="panel rounded-[1.5rem] p-6 transition hover:-translate-y-0.5 hover:border-[rgba(230,0,0,0.25)]"
              >
                <h3 className="text-lg font-semibold text-[var(--ink)]">{service.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{service.text}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-[var(--accent)]">
                  View service →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services/" className="btn btn-primary">
              Explore All Services
            </Link>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <section id="why" className="section-tight">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">Why B.E.S.T</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              Why Choose B.E.S.T?
            </h2>
            <p className="lead mt-4">
              Rehabilitation focused on individual needs, accessible care options
              and consistent support throughout recovery.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item, index) => (
              <div key={item.title} className="panel rounded-[1.5rem] p-6">
                <div className="display text-3xl text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="founder" className="section">
        <div className="container grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-[2rem] border border-[var(--line)] bg-white shadow-[0_18px_40px_rgba(28,28,30,0.12)] lg:mx-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.founder}
              alt={`Professional headshot of ${site.founder.name}, MPT`}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div>
            <p className="eyebrow">Founder</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              {site.founder.name}
            </h2>
            <p className="mt-3 text-lg font-medium text-[var(--accent)]">
              {site.founder.qualification}
            </p>
            <p className="mt-1 text-[var(--ink-soft)]">{site.founder.role}</p>
            <p className="mt-5 leading-relaxed text-[var(--ink-soft)]">{site.founder.bio}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/our-team/" className="btn btn-primary">
                Meet Our Team
              </Link>
              <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-secondary">
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="section-tight">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">Patient Feedback</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              Patient Testimonials
            </h2>
            <p className="lead mt-4">
              Families choose B.E.S.T for clear communication, practical
              rehabilitation support and convenient clinic or home-visit care.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote key={item.attribution} className="panel rounded-[1.5rem] p-6">
                <p className="text-[var(--ink)] leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-4 text-sm font-medium text-[var(--ink-soft)]">
                  — {item.attribution}
                </footer>
              </blockquote>
            ))}
          </div>

          <a
            href={site.googleReviews}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary mt-8"
          >
            Read & Share Google Reviews
          </a>
        </div>
      </section>

      <section id="more" className="section">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">Also Available</p>
            <h2 className="display text-[clamp(2rem,4vw,3rem)] text-[var(--brand-deep)]">
              More Ways We Support Care
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Link href="/caretaker-services/" className="panel rounded-[1.5rem] p-6 transition hover:-translate-y-0.5">
              <h3 className="font-semibold text-[var(--brand-deep)]">Caretaker Services</h3>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">
                Request caretaker support or register for care work opportunities.
              </p>
            </Link>
            <Link href="/join-our-network/" className="panel rounded-[1.5rem] p-6 transition hover:-translate-y-0.5">
              <h3 className="font-semibold text-[var(--brand-deep)]">Join Our Network</h3>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">
                Physiotherapists can register to connect with professional opportunities.
              </p>
            </Link>
            <Link href="/hospital-partnership/" className="panel rounded-[1.5rem] p-6 transition hover:-translate-y-0.5">
              <h3 className="font-semibold text-[var(--brand-deep)]">Hospital Partnership</h3>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">
                Institutional staffing and rehabilitation partnership enquiries.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section id="appointment" className="section-tight">
        <div className="container grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Book Care</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              Book Your Physiotherapy Appointment
            </h2>
            <p className="lead mt-4">
              Submit an enquiry for a clinic appointment or home visit. Our team
              reviews each request and confirms availability manually.
            </p>
            <div className="mt-8 space-y-3 text-sm text-[var(--ink-soft)]">
              <p>
                Phone:{" "}
                <a href={site.phoneHref} className="font-medium text-[var(--accent)]">
                  {site.phone}
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[var(--accent)]"
                >
                  Chat with us
                </a>
              </p>
              <p>Hours: {site.hours}</p>
            </div>
          </div>
          <AppointmentForm />
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">Contact</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              Contact Information
            </h2>
            <p className="lead mt-4">
              Have questions about physiotherapy, rehabilitation or home visits?
              Reach out by phone, WhatsApp or the enquiry form.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <div className="panel rounded-[1.5rem] p-6">
                <h3 className="font-semibold text-[var(--brand-deep)]">Clinic Details</h3>
                <ul className="mt-4 space-y-3 text-[var(--ink-soft)]">
                  <li>
                    Mobile:{" "}
                    <a href={site.phoneHref} className="font-medium text-[var(--ink)]">
                      {site.phone}
                    </a>
                  </li>
                  <li>
                    Email:{" "}
                    <a href={site.emailHref} className="font-medium text-[var(--ink)] break-all">
                      {site.email}
                    </a>
                  </li>
                  <li>Address: {site.location}</li>
                  <li>Hours: {site.hours}</li>
                </ul>
                <p className="mt-3 text-xs text-[var(--ink-soft)]">{site.hoursNote}</p>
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
                  <Link href="/contact-us/" className="btn btn-primary">
                    Full Contact Page
                  </Link>
                </div>
              </div>

              <EnquiryForm title="Contact Enquiry" subject="B.E.S.T Contact Enquiry" />
            </div>

            <div className="space-y-6">
              <div className="relative min-h-[260px] overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images.contact}
                  alt="Consultation desk at B.E.S.T Physiotherapy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white">
                <div className="border-b border-[var(--line)] px-5 py-4">
                  <h3 className="font-semibold text-[var(--brand-deep)]">Find Us on Google</h3>
                  <p className="mt-1 text-sm text-[var(--ink-soft)]">{site.location}</p>
                  <a
                    href={site.googleMaps}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex text-sm font-semibold text-[var(--accent)]"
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
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
