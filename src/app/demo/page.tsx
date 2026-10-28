import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import JsonLd, { pageStructuredData } from "@/components/JsonLd";
import ProductTour from "@/components/ProductTour";
import { ArrowRight, MousePointerClick } from "lucide-react";

export const metadata: Metadata = {
  title: "Product Tour — Deetzo",
  description:
    "Take a self-guided tour of Deetzo: production control & quality, CRM pipeline, work orders, invoicing, purchases, books, tasks and inventory — see the real product before you book a demo.",
};

export default function DemoPage() {
  return (
    <>
      <JsonLd id="page-structured-data" data={pageStructuredData["/demo"]} />
      {/* Header */}
      <section className="relative overflow-hidden bg-white py-12 sm:py-14">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-5">
                <MousePointerClick className="h-4 w-4" />
                Self-guided tour · 35 product screens
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                See Deetzo in action
              </h1>
              <p className="mt-4 text-lg text-muted leading-relaxed">
                Walk through the actual product, from production control and
                quality to the CRM pipeline, invoicing, purchases, books and inventory.
                Pick any screen, or sit back and let it play.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Interactive tour */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <ProductTour />
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white">
              Want to see it on your business?
            </h2>
            <p className="mt-3 text-violet-100 max-w-2xl mx-auto">
              Book a free 30-minute live demo — we&apos;ll walk through your
              workflows, answer questions, and tailor a quote to the modules you
              need.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact?interest=Product Demo"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-base font-semibold text-primary hover:bg-violet-50 transition-colors"
              >
                Book a Free Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                How Pricing Works
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
