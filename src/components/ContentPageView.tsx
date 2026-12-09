import Image from "next/image";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import type { ContentBlock, ContentPage } from "@/lib/content-pages";
import { site } from "@/lib/site";

function ButtonLink({
  label,
  href,
  style = "primary",
}: {
  label: string;
  href: string;
  style?: "primary" | "secondary" | "accent";
}) {
  const className =
    style === "accent" ? "btn btn-accent" : style === "secondary" ? "btn btn-secondary" : "btn btn-primary";

  if (href.startsWith("http") || href.startsWith("tel:") || href.startsWith("#")) {
    return (
      <a
        href={href}
        className={className}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraphs":
      return (
        <div className="space-y-4">
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-[var(--ink-soft)]">
              {paragraph}
            </p>
          ))}
        </div>
      );
    case "bullets":
      return (
        <div>
          {block.heading && (
            <p className="mb-3 text-sm font-medium text-[var(--ink-soft)]">{block.heading}</p>
          )}
          <ul className="grid gap-2 sm:grid-cols-2">
            {block.items.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[rgba(247,251,249,0.75)] px-4 py-3 text-sm text-[var(--ink)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-soft)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "cards":
      return (
        <div>
          {block.heading && (
            <h3 className="mb-4 text-lg font-semibold text-[var(--brand-deep)]">{block.heading}</h3>
          )}
          <div className="grid gap-4 md:grid-cols-2">
            {block.cards.map((card) => (
              <div key={card.title} className="panel overflow-hidden rounded-[1.25rem]">
                {card.image && (
                  <div className="aspect-[4/5] bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${card.image}`}
                      alt={card.imageAlt || card.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-semibold text-[var(--brand-deep)]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "steps":
      return (
        <div>
          {block.heading && (
            <h3 className="mb-4 text-lg font-semibold text-[var(--brand-deep)]">{block.heading}</h3>
          )}
          <ol className="space-y-3">
            {block.steps.map((step, index) => (
              <li key={step.title} className="panel flex gap-4 rounded-[1.25rem] p-4">
                <div className="display text-2xl text-[var(--brand-soft)]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--ink)]">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      );
    case "faq":
      return (
        <div className="space-y-3">
          {block.items.map((faq) => (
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
      );
    case "note":
      return (
        <p className="rounded-2xl border border-dashed border-[rgba(0,104,0,0.28)] bg-[rgba(0,104,0,0.05)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-soft)]">
          {block.text}
        </p>
      );
    case "cta":
      return (
        <div className="overflow-hidden rounded-[1.75rem] bg-[var(--brand-deep)] px-6 py-8 text-white md:px-8">
          <h3 className="display text-[clamp(1.6rem,3vw,2.3rem)]">{block.heading}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
            {block.text}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {block.buttons.map((button) => (
              <ButtonLink key={button.label} {...button} />
            ))}
          </div>
        </div>
      );
    case "form":
      return <EnquiryForm variant={block.form} />;
    default:
      return null;
  }
}

export default function ContentPageView({ page }: { page: ContentPage }) {
  return (
    <>
      <section className="relative overflow-hidden pt-28 md:pt-32">
        <div className="absolute inset-0">
          {page.banner.image.startsWith("http") ? (
            <Image
              src={page.banner.image}
              alt={page.banner.heading}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${page.banner.image}`}
              alt={page.banner.heading}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(22,22,24,0.88)_0%,rgba(22,22,24,0.62)_55%,rgba(22,22,24,0.4)_100%)]" />
        </div>
        <div className="container relative py-16 md:py-20">
          {page.banner.eyebrow && (
            <p className="text-sm font-semibold tracking-[0.18em] text-[#ffb3b3] uppercase">
              {page.banner.eyebrow}
            </p>
          )}
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.2rem,5vw,4rem)] text-white">
            {page.banner.heading}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85 md:text-xl">{page.banner.subheading}</p>
          {page.banner.description && (
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/75">
              {page.banner.description}
            </p>
          )}
          {page.banner.buttons && page.banner.buttons.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {page.banner.buttons.map((button) => (
                <ButtonLink key={button.label} {...button} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-tight">
        <div className="container space-y-12">
          {page.sections.map((section, index) => (
            <div key={`${section.heading || "section"}-${index}`} className="space-y-5">
              {section.heading && (
                <h2 className="display text-[clamp(1.7rem,3vw,2.5rem)] text-[var(--brand-deep)]">
                  {section.heading}
                </h2>
              )}
              {section.blocks.map((block, blockIndex) => (
                <Block key={`${block.type}-${blockIndex}`} block={block} />
              ))}
            </div>
          ))}

          <div className="panel rounded-[1.5rem] p-6 text-sm text-[var(--ink-soft)]">
            <p className="font-medium text-[var(--ink)]">{site.name}</p>
            <p className="mt-1">
              Phone: <a href={site.phoneHref}>{site.phone}</a> · Email:{" "}
              <a href={site.emailHref}>{site.email}</a>
            </p>
            <p className="mt-1">{site.location}</p>
          </div>
        </div>
      </section>
    </>
  );
}
