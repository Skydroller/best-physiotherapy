"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { physioServices, site } from "@/lib/site";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/services/home-visit-physiotherapy", label: "Home Visit" },
  { href: "/#contact", label: "Contact" },
];

const moreLinks = [
  { href: "/#caretaker", label: "Caretaker Services" },
  { href: "/#network", label: "Join Our Network" },
  { href: "/#partnership", label: "Hospital Partnership" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openPhysio, setOpenPhysio] = useState(false);
  const [openMore, setOpenMore] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    setOpenMore(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-[var(--line)] bg-[rgba(247,251,249,0.96)] shadow-[0_8px_28px_rgba(20,36,33,0.08)] backdrop-blur-xl"
          : "border-b border-white/15 bg-[rgba(10,63,57,0.72)] backdrop-blur-md"
      }`}
    >
      <div className="container flex items-center justify-between gap-3 py-3 md:py-3.5">
        <Link href="#home" className="group shrink-0" onClick={closeAll}>
          <div
            className={`display text-[1.4rem] leading-none md:text-[1.55rem] ${
              scrolled || open ? "text-[var(--brand-deep)]" : "text-white"
            }`}
          >
            {site.shortName}
          </div>
          <div
            className={`mt-1 text-[0.68rem] font-medium tracking-[0.04em] md:text-[0.72rem] ${
              scrolled || open ? "text-[var(--ink-soft)]" : "text-white/75"
            }`}
          >
            Physiotherapy & Rehabilitation
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {primaryLinks.slice(0, 2).map((link) => (
            <NavLink key={link.href} href={link.href} light={!scrolled}>
              {link.label}
            </NavLink>
          ))}

          <Dropdown
            label="Services"
            open={openPhysio}
            setOpen={setOpenPhysio}
            light={!scrolled}
          >
            <Link
              href="/services"
              className="block rounded-xl px-3 py-2 text-sm font-semibold text-[var(--brand)] transition hover:bg-[rgba(15,92,82,0.08)]"
              onClick={closeAll}
            >
              View All Services
            </Link>
            {physioServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="block rounded-xl px-3 py-2 text-sm text-[var(--ink-soft)] transition hover:bg-[rgba(15,92,82,0.08)] hover:text-[var(--brand-deep)]"
                onClick={closeAll}
              >
                {service.label}
              </Link>
            ))}
          </Dropdown>

          <NavLink href="/services/home-visit-physiotherapy" light={!scrolled}>
            Home Visit
          </NavLink>

          <Dropdown
            label="More"
            open={openMore}
            setOpen={setOpenMore}
            light={!scrolled}
          >
            {moreLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block rounded-xl px-3 py-2 text-sm text-[var(--ink-soft)] transition hover:bg-[rgba(15,92,82,0.08)] hover:text-[var(--brand-deep)]"
                onClick={closeAll}
              >
                {item.label}
              </Link>
            ))}
          </Dropdown>

          <NavLink href="#contact" light={!scrolled}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className={`btn !min-h-10 !px-4 !text-sm ${
              scrolled
                ? "btn-secondary"
                : "!border-white/30 !bg-white/10 !text-white hover:!bg-white/20"
            }`}
          >
            WhatsApp
          </a>
          <Link href="/#appointment" className="btn btn-primary !min-h-10 !px-4 !text-sm">
            Book Appointment
          </Link>
        </div>

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border xl:hidden ${
            scrolled || open
              ? "border-[var(--line)] bg-white/90 text-[var(--ink)]"
              : "border-white/25 bg-white/15 text-white"
          }`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-current transition ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-current transition ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-4.75rem)] overflow-y-auto border-t border-[var(--line)] bg-[rgba(247,251,249,0.98)] xl:hidden">
          <div className="container flex flex-col gap-1 py-4">
            {primaryLinks.map((link) => (
              <MobileLink key={link.href} href={link.href} onClick={closeAll}>
                {link.label}
              </MobileLink>
            ))}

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
                <Link
                  href="/services"
                  className="block py-2 text-sm font-semibold text-[var(--brand)]"
                  onClick={closeAll}
                >
                  View All Services
                </Link>
                {physioServices.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="block py-2 text-sm text-[var(--ink-soft)]"
                    onClick={closeAll}
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            )}

            {moreLinks.map((item) => (
              <MobileLink key={item.href + item.label} href={item.href} onClick={closeAll}>
                {item.label}
              </MobileLink>
            ))}

            <div className="mt-3 grid gap-2 pb-4 md:hidden">
              <Link href="/#appointment" className="btn btn-primary" onClick={closeAll}>
                Book an Appointment
              </Link>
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

function NavLink({
  href,
  children,
  light,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-3 py-2 text-sm font-medium transition ${
        light
          ? "text-white/85 hover:bg-white/10 hover:text-white"
          : "text-[var(--ink-soft)] hover:bg-[rgba(15,92,82,0.08)] hover:text-[var(--ink)]"
      }`}
    >
      {children}
    </Link>
  );
}

function Dropdown({
  label,
  open,
  setOpen,
  light,
  children,
}: {
  label: string;
  open: boolean;
  setOpen: (value: boolean) => void;
  light?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition ${
          light
            ? "text-white/85 hover:bg-white/10 hover:text-white"
            : "text-[var(--ink-soft)] hover:bg-[rgba(15,92,82,0.08)] hover:text-[var(--ink)]"
        }`}
        aria-expanded={open}
      >
        {label}
        <Chevron open={open} />
      </button>
      {open && (
        <div className="absolute left-0 top-full min-w-[240px] pt-2">
          <div className="panel max-h-[360px] overflow-auto rounded-2xl p-2 shadow-xl">{children}</div>
        </div>
      )}
    </div>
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
