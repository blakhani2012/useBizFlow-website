"use client";

import AnimatedSection from "@/components/AnimatedSection";
import {
  Target,
  Heart,
  Lightbulb,
  ArrowRight,
  Users,
  Globe,
  Zap,
  MapPin,
} from "lucide-react";
import Link from "next/link";

const values = [
  {
    icon: Target,
    title: "Simplicity First",
    description:
      "We believe business software should be intuitive, not intimidating. Every feature is designed to reduce complexity, not add it.",
  },
  {
    icon: Heart,
    title: "Built for India",
    description:
      "GST compliance, Indian accounting standards, and local business workflows baked in from day one. Global ready, locally rooted.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    description:
      "We ship improvements every week. Our roadmap is driven by real feedback from real businesses using Deetzo daily.",
  },
  {
    icon: Users,
    title: "Customer Success",
    description:
      "Your success is our success. We provide hands-on onboarding, responsive support, and proactive guidance to help you grow.",
  },
];

const milestones = [
  {
    year: "2023",
    title: "The Beginning",
    description:
      "Started as an internal tool at Finscape Innovation to manage our own business operations more efficiently.",
  },
  {
    year: "2024",
    title: "Product Evolution",
    description:
      "Expanded from a simple invoicing tool to a full ERP platform with CRM, inventory, and manufacturing modules.",
  },
  {
    year: "2025",
    title: "SaaS Launch",
    description:
      "Transformed into a multi-tenant SaaS platform, opening Deetzo to businesses of all sizes across India.",
  },
  {
    year: "2026",
    title: "Scaling Up",
    description:
      "Production Control & Quality module launched. Deeper integrations and more industries next.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-violet-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground">
                Enterprise-grade tools for growing Indian businesses
              </h1>
              <p className="mt-5 text-lg text-muted leading-relaxed">
                Deetzo was born from a simple idea: growing businesses in India
                deserve enterprise-grade tools without the enterprise-grade complexity
                or cost.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Deetzo started as an internal tool at Finscape Innovation. We were
                  tired of juggling between a CRM, an invoicing tool, a separate
                  inventory system, and spreadsheets for everything else.
                </p>
                <p>
                  We realized that thousands of small and mid-sized businesses in India
                  face the same challenge. They need powerful software but can&apos;t afford
                  or don&apos;t need the complexity of SAP or Oracle.
                </p>
                <p>
                  So we built Deetzo — an all-in-one platform that brings CRM,
                  inventory, sales, purchases, manufacturing, and task management
                  together in one beautiful, affordable package.
                </p>
                <p>
                  Today, Deetzo is a multi-tenant SaaS platform serving businesses
                  across manufacturing, trading, and services industries. And we&apos;re
                  just getting started.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <dl className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border border-slate-100 divide-y divide-slate-200/70">
                {[
                  { icon: MapPin, term: "Based in", detail: "Ahmedabad, Gujarat. Built by Finscape Innovation." },
                  { icon: Globe, term: "Runs on", detail: "Web, iOS and Android from a single codebase." },
                  { icon: Zap, term: "Seven modules", detail: "CRM, inventory, sales, purchases, production, tasks and books." },
                  { icon: Users, term: "Shaped with", detail: "Pilot customers in manufacturing, trading and services." },
                ].map((item) => (
                  <div key={item.term} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <item.icon className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-sm font-semibold text-foreground">{item.term}</dt>
                      <dd className="text-sm text-muted mt-0.5">{item.detail}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground">Our Journey</h2>
              <p className="mt-3 text-muted">
                From internal tool to a full-featured SaaS platform.
              </p>
            </div>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200" />
            <div className="space-y-10">
              {milestones.map((milestone, i) => (
                <AnimatedSection key={milestone.year} delay={i * 0.1}>
                  <div className="relative pl-12">
                    <div className="absolute left-2.5 top-5 h-3 w-3 rounded-full bg-primary ring-4 ring-surface" />
                    <div className="bg-white rounded-xl border border-slate-200 p-5">
                      <div className="text-xs font-semibold text-primary mb-1">
                        {milestone.year}
                      </div>
                      <h3 className="text-base font-semibold text-foreground mb-1">
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-muted">{milestone.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-foreground">What we believe</h2>
              <p className="mt-3 text-muted">
                The principles that guide everything we build.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <div className="bg-surface rounded-xl p-6 border border-slate-100 h-full">
                  <value.icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="text-base font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-primary-dark py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white">
              See Deetzo on your own workflows
            </h2>
            <p className="mt-3 text-violet-100">
              A free 30-minute demo, then a quote for exactly the modules you need.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact?interest=Product Demo"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-base font-semibold text-primary hover:bg-violet-50 transition-colors"
              >
                Book a Free Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Take the Product Tour
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
