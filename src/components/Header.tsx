"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { physioServices, site } from "@/lib/site";

const caretakerLinks = [
  { href: "#caretaker", label: "Request a Caretaker" },
  { href: "#caretaker", label: "Apply for Caretaker Jobs" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openPhysio, setOpenPhysio] = useState(false);
  const [openCare, setOpenCare] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeAll = () => {
    setOpen(false);
    setOpenPhysio(false);
    setOpenCare(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-[var(--line)] bg-[rgba(247,251,249,0.92)] shadow-[0_10px_30px_rgba(20,36,33,0.06)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between gap-4 py-3 md:py-4">
        <Link href="#home" className="group min-w-0" onClick={closeAll}>
          <div className="display text-[1.35rem] leading-none text-[var(--brand-deep)] md:text-[1.55rem]">
            {site.shortName}
          </div>
          <div className="mt-1 truncate text-[0.68rem] font-medium tracking-[0.04em] text-[var(--ink-soft)] md:text-[0.72rem]">
            Physiotherapy & Rehabilitation
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink href="#home">Home</NavLink>
          <NavLink href="#about">About Us</NavLink>

          <div
            className="relative"
            onMouseEnter={() => setOpenPhysio(true)}
            onMouseLeave={() => setOpenPhysio(false)}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-[var(--ink-soft)] transition hover:bg-white/70 hover:text-[var(--ink)]"
              aria-expanded={openPhysio}
            >
              Physiotherapy Services
              <Chevron open={openPhysio} />
            </button>
            {openPhysio && (
              <div className="absolute left-0 top-full w-[320px] pt-2">
                <div className="panel max-h-[360px] overflow-auto rounded-2xl p-2 shadow-xl">
                  {physioServices.map((service) => (
                    <Link
                      key={service}
                      href="#services"
                      className="block rounded-xl px-3 py-2 text-sm text-[var(--ink-soft)] transition hover:bg-[rgba(15,92,82,0.08)] hover:text-[var(--brand-deep)]"
                      onClick={closeAll}
                    >
                      {service}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink href="#home-visit">Home Physiotherapy</NavLink>

          <div
            className="relative"
            onMouseEnter={() => setOpenCare(true)}
            onMouseLeave={() => setOpenCare(false)}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-[var(--ink-soft)] transition hover:bg-white/70 hover:text-[var(--ink)]"
              aria-expanded={openCare}
            >
              Caretaker Services
              <Chevron open={openCare} />
            </button>
            {openCare && (
              <div className="absolute left-0 top-full w-[240px] pt-2">
                <div className="panel rounded-2xl p-2 shadow-xl">
                  {caretakerLinks.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-sm text-[var(--ink-soft)] transition hover:bg-[rgba(15,92,82,0.08)] hover:text-[var(--brand-deep)]"
                      onClick={closeAll}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink href="#network">Join Our Network</NavLink>
          <NavLink href="#partnership">Hospital Partnership</NavLink>
          <NavLink href="#contact">Contact Us</NavLink>
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-secondary !min-h-10 !px-4 !text-sm">
            WhatsApp Us
          </a>
          <a href="#appointment" className="btn btn-primary !min-h-10 !px-4 !text-sm">
            Book an Appointment
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white/80 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-[var(--ink)] transition ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-5 bg-[var(--ink)] transition ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-[var(--ink)] transition ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-[var(--line)] bg-[rgba(247,251,249,0.98)] lg:hidden">
          <div className="container flex flex-col gap-1 py-4">
            <MobileLink href="#home" onClick={closeAll}>
              Home
            </MobileLink>
            <MobileLink href="#about" onClick={closeAll}>
              About Us
            </MobileLink>
            <button
              type="button"
              className="flex items-center justify-between rounded-xl px-3 py-3 text-left text-base font-medium"
              onClick={() => setOpenPhysio((v) => !v)}
            >
              Physiotherapy Services
              <Chevron open={openPhysio} />
            </button>
            {openPhysio && (
              <div className="mb-2 ml-2 border-l border-[var(--line)] pl-3">
                {physioServices.map((service) => (
                  <Link
                    key={service}
                    href="#services"
                    className="block py-2 text-sm text-[var(--ink-soft)]"
                    onClick={closeAll}
                  >
                    {service}
                  </Link>
                ))}
              </div>
            )}
            <MobileLink href="#home-visit" onClick={closeAll}>
              Home Physiotherapy
            </MobileLink>
            <button
              type="button"
              className="flex items-center justify-between rounded-xl px-3 py-3 text-left text-base font-medium"
              onClick={() => setOpenCare((v) => !v)}
            >
              Caretaker Services
              <Chevron open={openCare} />
            </button>
            {openCare && (
              <div className="mb-2 ml-2 border-l border-[var(--line)] pl-3">
                {caretakerLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block py-2 text-sm text-[var(--ink-soft)]"
                    onClick={closeAll}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
            <MobileLink href="#network" onClick={closeAll}>
              Join Our Network
            </MobileLink>
            <MobileLink href="#partnership" onClick={closeAll}>
              Hospital Partnership
            </MobileLink>
            <MobileLink href="#contact" onClick={closeAll}>
              Contact Us
            </MobileLink>
            <div className="mt-3 grid gap-2 pb-4">
              <a href="#appointment" className="btn btn-primary" onClick={closeAll}>
                Book an Appointment
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                onClick={closeAll}
              >
                WhatsApp Us
              </a>
              <a href={site.phoneHref} className="btn btn-accent" onClick={closeAll}>
                Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-full px-3 py-2 text-sm font-medium text-[var(--ink-soft)] transition hover:bg-white/70 hover:text-[var(--ink)]"
    >
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} onClick={onClick} className="rounded-xl px-3 py-3 text-base font-medium">
      {children}
    </Link>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      className={`transition ${open ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
