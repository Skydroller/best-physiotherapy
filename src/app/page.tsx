import Image from "next/image";
import Link from "next/link";
import AppointmentForm from "@/components/AppointmentForm";
import EnquiryForm from "@/components/EnquiryForm";
import {
  homeVisitServices,
  images,
  partnershipServices,
  physioServices,
  site,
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
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(10,63,57,0.82)_0%,rgba(10,63,57,0.55)_42%,rgba(10,63,57,0.28)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(31,138,122,0.28),transparent_45%)]" />
        </div>

        <div className="container relative flex min-h-[100svh] flex-col justify-end pb-16 pt-28 md:justify-center md:pb-24 md:pt-32">
          <div className="max-w-3xl text-white">
            <p className="reveal text-sm font-semibold tracking-[0.22em] uppercase text-[#d7efe9]">
              {site.shortName} Physiotherapy
            </p>
            <h1 className="reveal reveal-delay-1 display mt-4 text-[clamp(2.6rem,8vw,5.4rem)] text-white">
              {site.tagline}
            </h1>
            <p className="reveal reveal-delay-2 mt-5 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
              Professional Physiotherapy & Rehabilitation Services in Raipur.
            </p>
            <p className="reveal reveal-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-white/75">
              At {site.name}, we focus on helping individuals improve mobility,
              manage pain, regain strength and work towards better physical
              independence through professional physiotherapy and rehabilitation
              care. Whether you need treatment at our clinic or physiotherapy at
              home, we are here to support your rehabilitation journey.
            </p>
            <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#appointment" className="btn btn-primary">
                Book an Appointment
              </a>
              <a href="#home-visit" className="btn btn-secondary !bg-white/15 !text-white !border-white/30">
                Book Home Visit
              </a>
              <a href={site.phoneHref} className="btn btn-accent">
                Call Now – {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">About Us</p>
            <h2 className="display text-[clamp(2rem,4vw,3.4rem)] text-[var(--brand-deep)]">
              About {site.name}
            </h2>
            <p className="mt-3 text-xl text-[var(--ink-soft)]">
              Helping You Move Better, Live Better.
            </p>
            <div className="mt-6 space-y-4 text-[var(--ink-soft)] leading-relaxed">
              <p>
                {site.name} is a physiotherapy and rehabilitation care center
                based in Raipur, Chhattisgarh, dedicated to supporting individuals
                in improving their movement, physical strength and overall
                mobility.
              </p>
              <p>
                We understand that every patient has different physical needs and
                recovery goals. Our approach focuses on understanding individual
                conditions and providing appropriate physiotherapy and
                rehabilitation support.
              </p>
              <p>
                From neurological rehabilitation and orthopedic conditions to
                pediatric physiotherapy, post-surgical rehabilitation and home
                physiotherapy services, we aim to make professional
                rehabilitation care accessible to individuals who need it.
              </p>
              <p>
                We also provide caretaker service requests and work opportunities
                for caretakers, connect physiotherapists through our professional
                network, and offer physiotherapy staffing and support
                opportunities for hospitals and healthcare institutions.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="panel rounded-2xl p-5">
                <h3 className="font-semibold text-[var(--brand)]">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  To make physiotherapy and rehabilitation services more
                  accessible while supporting individuals in their journey
                  towards improved mobility, independence and quality of life.
                </p>
              </div>
              <div className="panel rounded-2xl p-5">
                <h3 className="font-semibold text-[var(--brand)]">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  To build a trusted physiotherapy and rehabilitation network
                  that connects patients, healthcare professionals, caretakers
                  and hospitals through accessible and responsible care services.
                </p>
              </div>
            </div>

            <a href="#contact" className="btn btn-primary mt-8">
              Learn More About Us
            </a>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem]">
            <Image
              src={images.about}
              alt="Rehabilitation session with guided support"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section id="services" className="section-tight">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">Care Options</p>
            <h2 className="display text-[clamp(2rem,4vw,3.3rem)] text-[var(--brand-deep)]">
              Our Physiotherapy Services
            </h2>
            <p className="mt-3 text-xl text-[var(--ink-soft)]">
              Comprehensive Physiotherapy & Rehabilitation Care.
            </p>
            <p className="lead mt-4">
              We offer physiotherapy and rehabilitation services for different
              age groups and physical conditions, with clinic-based and
              home-visit care options.
            </p>
          </div>

          <div className="mt-8 relative mb-8 h-56 overflow-hidden rounded-[1.75rem] md:h-72">
            <Image
              src={images.service}
              alt="Active physiotherapy and mobility training"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,63,57,0.55),transparent)]" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {physioServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="rounded-2xl border border-[var(--line)] bg-[rgba(247,251,249,0.7)] px-4 py-4 text-[0.95rem] font-medium text-[var(--ink)] transition hover:-translate-y-0.5 hover:border-[rgba(15,92,82,0.28)] hover:bg-white hover:text-[var(--brand-deep)]"
              >
                {service.label}
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services" className="btn btn-primary">
              Explore All Services
            </Link>
            <a href="#appointment" className="btn btn-secondary">
              Book a Consultation
            </a>
          </div>
        </div>
      </section>

      <section id="home-visit" className="section">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <div className="relative order-2 min-h-[380px] overflow-hidden rounded-[2rem] lg:order-1">
            <Image
              src={images.homeVisit}
              alt="Home physiotherapy visit for recovery support"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow">Home Care</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              Professional Physiotherapy at Your Home
            </h2>
            <p className="mt-3 text-xl text-[var(--ink-soft)]">
              Quality Rehabilitation Care, Right at Your Doorstep.
            </p>
            <p className="mt-5 leading-relaxed text-[var(--ink-soft)]">
              Visiting a clinic may not always be convenient, especially for
              elderly individuals, post-surgical patients and people with
              mobility challenges.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">
              B.E.S.T Physiotherapy offers home-visit physiotherapy enquiry and
              booking services in selected areas of Raipur. Get in touch with us
              to discuss your condition, location and preferred appointment
              schedule.
            </p>
            <ul className="mt-6 space-y-2">
              {homeVisitServices.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[var(--ink)]">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--brand-soft)]" />
                  {item}
                </li>
              ))}
            </ul>
            <a href="#appointment" className="btn btn-primary mt-8">
              Book a Home Visit
            </a>
          </div>
        </div>
      </section>

      <section id="why" className="section-tight">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">Why B.E.S.T</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              Why Choose B.E.S.T Physiotherapy?
            </h2>
            <p className="lead mt-4">
              We believe that rehabilitation should focus on individual needs,
              appropriate care and consistent support.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item, index) => (
              <div key={item.title} className="panel rounded-[1.5rem] p-6">
                <div className="display text-3xl text-[var(--brand-soft)]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="caretaker" className="section">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem]">
            <Image
              src={images.caretaker}
              alt="Caretaker supporting an elderly person"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
          <div>
            <p className="eyebrow">Support Network</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              Caretaker Services – Care That Matters
            </h2>
            <p className="mt-3 text-xl text-[var(--ink-soft)]">
              Finding the Right Care Support Made Easier.
            </p>
            <p className="mt-5 leading-relaxed text-[var(--ink-soft)]">
              We help families submit requests for caretaker support based on
              their individual requirements. Whether you need assistance for an
              elderly family member, daily living support, companionship or
              mobility assistance, you can share your requirements with our team.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="panel rounded-2xl p-5">
                <h3 className="font-semibold text-[var(--brand-deep)]">
                  For Families – Request a Caretaker
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  Looking for a caretaker? Submit your requirements and our team
                  can review your request.
                </p>
                <a
                  href={`${site.whatsappHref}?text=${encodeURIComponent("Hello B.E.S.T, I would like to request a caretaker.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary mt-5 !min-h-11"
                >
                  Request a Caretaker
                </a>
              </div>
              <div className="panel rounded-2xl p-5">
                <h3 className="font-semibold text-[var(--brand-deep)]">
                  For Caretakers – Find Work Opportunities
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  Looking for work opportunities? Register with B.E.S.T and share
                  your experience, skills and availability.
                </p>
                <a
                  href={`${site.whatsappHref}?text=${encodeURIComponent("Hello B.E.S.T, I would like to apply for caretaker jobs.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary mt-5 !min-h-11"
                >
                  Apply for Caretaker Jobs
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="network" className="section-tight">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Professionals</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              Join the B.E.S.T Physiotherapist Network
            </h2>
            <p className="mt-3 text-xl text-[var(--ink-soft)]">
              Grow Your Professional Opportunities With Us.
            </p>
            <p className="mt-5 leading-relaxed text-[var(--ink-soft)]">
              Are you a qualified physiotherapist looking to connect with new
              professional opportunities? Join the B.E.S.T network by submitting
              your qualifications, experience, specialization and service
              location. We welcome applications from eligible BPT and MPT
              professionals.
            </p>
            <a
              href={`${site.whatsappHref}?text=${encodeURIComponent("Hello B.E.S.T, I would like to register as a physiotherapist.")}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-8"
            >
              Register as a Physiotherapist
            </a>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem]">
            <Image
              src={images.network}
              alt="Physiotherapy professionals collaborating"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section id="partnership" className="section">
        <div className="container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem]">
            <Image
              src={images.hospital}
              alt="Hospital corridor representing healthcare partnerships"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
          <div>
            <p className="eyebrow">Institutions</p>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] text-[var(--brand-deep)]">
              Hospital & Healthcare Partnerships
            </h2>
            <p className="mt-3 text-xl text-[var(--ink-soft)]">
              Reliable Physiotherapy Staffing and Rehabilitation Support.
            </p>
            <p className="mt-5 leading-relaxed text-[var(--ink-soft)]">
              B.E.S.T welcomes partnership enquiries from hospitals, healthcare
              centers and medical institutions looking for physiotherapy staffing
              and rehabilitation support.
            </p>
            <ul className="mt-6 space-y-2">
              {partnershipServices.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[var(--ink)]">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[var(--ink-soft)]">
              Share your institutional requirements with our team.
            </p>
            <a
              href={`${site.whatsappHref}?text=${encodeURIComponent("Hello B.E.S.T, we would like to discuss a hospital partnership.")}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-8"
            >
              Discuss a Partnership
            </a>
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
              Get in touch with our team to discuss your physiotherapy
              requirements and appointment preferences. Submitted requests are
              reviewed by the clinic for manual confirmation.
            </p>
            <div className="mt-8 space-y-3 text-sm text-[var(--ink-soft)]">
              <p>
                Phone:{" "}
                <a href={site.phoneHref} className="font-medium text-[var(--brand)]">
                  {site.phone}
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[var(--brand)]"
                >
                  Chat with us
                </a>
              </p>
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
              Get in Touch With B.E.S.T
            </h2>
            <p className="lead mt-4">
              Have questions about physiotherapy, rehabilitation, home visits or
              caretaker services? Our team is available to receive your
              enquiries.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <div className="panel rounded-[1.5rem] p-6">
                <h3 className="font-semibold text-[var(--brand-deep)]">Contact Information</h3>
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
                  <a href="#appointment" className="btn btn-primary">
                    Send an Enquiry
                  </a>
                </div>
              </div>

              <div className="panel rounded-[1.5rem] p-6">
                <h3 className="font-semibold text-[var(--brand-deep)]">Business Hours</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                  Monday – Saturday: 9:00 AM – 7:00 PM
                  <br />
                  Sunday: By appointment
                </p>
                <p className="mt-3 text-xs text-[var(--ink-soft)]">
                  Hours may vary for home visits. Please confirm while booking.
                </p>
              </div>

              <EnquiryForm title="Contact Enquiry" subject="B.E.S.T Contact Enquiry" />
            </div>

            <div className="space-y-6">
              <div className="relative min-h-[260px] overflow-hidden rounded-[1.5rem]">
                <Image
                  src={images.contact}
                  alt="Healthcare reception and patient care setting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white">
                <iframe
                  title="B.E.S.T Physiotherapy location map"
                  src={site.mapsEmbed}
                  className="h-[360px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="panel rounded-[1.5rem] p-6">
                <h3 className="font-semibold text-[var(--brand-deep)]">Google Reviews</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  After your visit, share your experience on Google Reviews to
                  help other families find trusted physiotherapy care in Raipur.
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=BEST+Physiotherapy+Raipur"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary mt-5"
                >
                  Find Us on Google
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
