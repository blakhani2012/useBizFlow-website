import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { screenshotSources } from "@/lib/screenshots";

// Sections shared by the industry pages: /manufacturing-erp, /trading-erp and
// /services-erp. What is particular to one industry stays in that page.

/** Keep title and description in step with pageStructuredData in JsonLd.tsx. */
export function industryMetadata(
  path: string,
  title: string,
  description: string,
  ogImageAlt: string
): Metadata {
  const ogImage = `/og${path}.png`;
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      siteName: "Deetzo",
      locale: "en_IN",
      url: path,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage, alt: ogImageAlt }],
    },
  };
}

export const demoHrefFor = (modules: string) =>
  `/contact?interest=${encodeURIComponent(
    "Product Demo"
  )}&modules=${encodeURIComponent(modules)}`;

/** Static, so the LCP paints with the first HTML. */
export function IndustryHero({
  title,
  intro,
  price,
  demoHref,
  tour,
  image,
}: {
  title: string;
  intro: string;
  price: React.ReactNode;
  demoHref: string;
  tour: { href: string; label: string };
  image: { src: string; alt: string };
}) {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="min-w-0">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
              {title}
            </h1>
            <p className="mt-6 text-lg text-muted leading-relaxed">{intro}</p>
            <p className="mt-5 text-base font-semibold text-foreground">
              {price}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Link
                href={demoHref}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
              >
                Book a Free Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={tour.href}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-slate-300 px-7 py-3.5 text-base font-semibold text-foreground hover:bg-surface transition-colors"
              >
                <PlayCircle className="h-5 w-5 text-primary" aria-hidden="true" />
                {tour.label}
              </Link>
            </div>
          </div>
          <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img
              {...screenshotSources(image.src)}
              alt={image.alt}
              width={1600}
              height={914}
              fetchPriority="high"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function IndustrySteps({
  title,
  intro,
  steps,
}: {
  title: string;
  intro: string;
  steps: { title: string; detail: string }[];
}) {
  return (
    <section className="border-y border-slate-200 bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted leading-relaxed">
            {intro}
          </p>
        </AnimatedSection>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <span className="text-sm font-semibold text-primary">{i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function IndustryCapabilities({
  title,
  items,
}: {
  title: string;
  items: { title: string; detail: React.ReactNode }[];
}) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            {title}
          </h2>
        </AnimatedSection>
        <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <div key={c.title} className="border-t border-slate-200 pt-5">
              <dt className="text-base font-semibold text-foreground">{c.title}</dt>
              <dd className="mt-2 text-sm text-muted leading-relaxed">{c.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function IndustryPriceCard({
  rows,
  total,
  beforeGst,
  askHref,
  children,
}: {
  rows: { label: string; note?: string; price: string }[];
  total: string;
  beforeGst: boolean;
  askHref: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-foreground">What it costs</h2>
      <dl className="mt-5 space-y-3 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-4">
            <dt className="text-foreground">
              {row.label}
              {row.note && (
                <span className="mt-0.5 block text-muted">{row.note}</span>
              )}
            </dt>
            <dd className="font-medium text-foreground">{row.price}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4 border-t border-slate-200 pt-4">
          <dt className="font-semibold text-foreground">
            Per month{beforeGst && ", before GST"}
          </dt>
          <dd className="text-2xl font-bold text-foreground">{total}</dd>
        </div>
      </dl>
      {children}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          href={askHref}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
        >
          Ask about this plan
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/pricing#add-modules"
          className="text-sm font-medium text-primary hover:underline"
        >
          Change users or modules
        </Link>
      </div>
    </div>
  );
}

export function IndustryFaq({ faqs }: { faqs: { q: string; a: React.ReactNode }[] }) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground">Common questions</h2>
        <dl className="mt-10 space-y-8">
          {faqs.map((faq) => (
            <div key={faq.q}>
              <dt>
                <h3 className="text-lg font-semibold text-foreground">{faq.q}</h3>
              </dt>
              <dd className="mt-2 text-muted leading-relaxed">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function IndustryCta({
  title,
  detail,
  demoHref,
}: {
  title: string;
  detail: string;
  demoHref: string;
}) {
  return (
    <section className="bg-primary py-16">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        <p className="mt-3 text-violet-100">{detail}</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href={demoHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-base font-semibold text-primary hover:bg-violet-50 transition-colors"
          >
            Book a Free Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/demo"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Take the Product Tour
          </Link>
        </div>
      </div>
    </section>
  );
}
