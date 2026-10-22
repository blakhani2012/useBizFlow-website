"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AnimatedSection from "@/components/AnimatedSection";
import { readAttribution } from "@/lib/attribution";
import { GOOGLE_ADS_LEAD_URL, googleAdsLeadBody } from "@/lib/google-ads-lead";
import { SocialLinks } from "@/components/SiteContact";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/social";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  MessageSquare,
  CheckCircle2,
  Loader2,
} from "lucide-react";

// Get your free access key at https://web3forms.com
// Enter support@deetzo.com to receive form submissions via email
const WEB3FORMS_ACCESS_KEY = "8fdca415-6ab8-4528-ad3d-43e89c8c7644";

type FieldName =
  | "first_name"
  | "last_name"
  | "email"
  | "company"
  | "phone"
  | "interest"
  | "message";

type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Optional leading "+", then 7-15 digits (E.164), once separators are stripped.
const PHONE_PATTERN = /^\+?\d{7,15}$/;

/** Returns the message to show for a field, or "" when the value is fine. */
function validateField(name: FieldName, rawValue: string): string {
  const value = rawValue.trim();

  switch (name) {
    case "first_name":
      return value ? "" : "Please enter your first name.";
    case "last_name":
      return value ? "" : "Please enter your last name.";
    case "email":
      if (!value) return "Please enter your work email.";
      return EMAIL_PATTERN.test(value)
        ? ""
        : "Please enter a valid email address, like you@company.com.";
    case "phone":
      if (!value) return "Please enter a phone number we can reach you on.";
      return PHONE_PATTERN.test(value.replace(/[\s().-]/g, ""))
        ? ""
        : "Please enter a valid phone number.";
    case "interest":
      return value ? "" : "Please choose what you are interested in.";
    case "message":
      return value ? "" : "Please tell us a little about what you need.";
    case "company":
      // Optional field.
      return "";
  }
}

// Campaign tags captured on landing (see AttributionTracker), added to the
// enquiry email so the campaign that earned the visit is on record.
const ATTRIBUTION_FIELDS = [
  ["utm_source", "utmSource"],
  ["utm_medium", "utmMedium"],
  ["utm_campaign", "utmCampaign"],
  ["utm_content", "utmContent"],
  ["utm_term", "utmTerm"],
  ["landing_path", "landingPath"],
  ["referrer", "referrer"],
] as const;

function interestFromQuery(value: string | null) {
  if (!value) return "";
  if (value === "Support") return "Technical Support";
  return value;
}

function ContactPageInner() {
  // Prefill from links like /contact?interest=Custom Pricing&modules=CRM,...
  // (set by the pricing page module picker and demo CTAs)
  const searchParams = useSearchParams();
  const modulesParam = searchParams.get("modules");

  const [submitted, setSubmitted] = useState(false);
  const [inAccount, setInAccount] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [interest, setInterest] = useState(searchParams.get("interest") ?? "");
  const [message, setMessage] = useState(
    modulesParam
      ? `Hi, I'd like a demo of Deetzo. We're interested in these modules: ${modulesParam}.`
      : ""
  );

  useEffect(() => {
    const nextInterest = interestFromQuery(searchParams.get("interest"));
    if (nextInterest) setInterest(nextInterest);
    const modules = searchParams.get("modules");
    const industry = searchParams.get("industry");
    if (modules) {
      setMessage(
        `Hi, I'd like a demo of Deetzo. We're interested in these modules: ${modules}.`
      );
    } else if (industry) {
      setMessage(
        `Hi, we are a ${industry.toLowerCase()} business. I'd like to talk about customizing Deetzo, and any integrations we need.`
      );
    }
  }, [searchParams]);

  const errorRef = useRef<HTMLDivElement>(null);

  // Move focus to the submit error so screen-reader and keyboard users land on
  // the failure instead of being left at the (now unchanged) submit button.
  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  const setFieldError = (name: FieldName, value: string) =>
    setFieldErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));

  // Validate as the visitor leaves each field, not only on submit.
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFieldError(e.target.name as FieldName, e.target.value);

  // Once a field is flagged, clear the flag as soon as typing fixes it.
  const revalidateIfFlagged = (name: FieldName, value: string) => {
    if (fieldErrors[name]) setFieldError(name, value);
  };

  /** `aria-describedby` for a field: its hint (if any) plus its error (if shown). */
  const describedBy = (name: FieldName, hintId?: string) =>
    [hintId, fieldErrors[name] ? `${name}-error` : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  const fieldClass = (name: FieldName, extra = "") =>
    [
      "w-full rounded-lg border px-4 py-2.5 text-sm text-foreground placeholder-slate-400 outline-none transition-colors focus-visible:ring-2",
      fieldErrors[name]
        ? "border-red-400 focus-visible:border-red-500 focus-visible:ring-red-200"
        : "border-slate-300 focus-visible:border-primary focus-visible:ring-primary/40",
      extra,
    ]
      .filter(Boolean)
      .join(" ");

  const fieldErrorNode = (name: FieldName) =>
    fieldErrors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-xs text-red-600">
        {fieldErrors[name]}
      </p>
    ) : null;

  /** Live props for a validated field: blur check, aria wiring, styling. */
  const validated = (name: FieldName, hintId?: string) => ({
    onBlur: handleBlur,
    "aria-invalid": fieldErrors[name] ? true : undefined,
    "aria-describedby": describedBy(name, hintId),
    className: fieldClass(name),
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    if (String(formData.get("botcheck") || "").trim()) {
      setSubmitted(true);
      setLoading(false);
      return;
    }

    const lead = fetch(GOOGLE_ADS_LEAD_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        googleAdsLeadBody({
          firstName: String(formData.get("first_name") || ""),
          lastName: String(formData.get("last_name") || ""),
          email: String(formData.get("email") || ""),
          phone: String(formData.get("phone") || ""),
          company: String(formData.get("company") || ""),
          interest: String(formData.get("interest") || ""),
          message: String(formData.get("message") || ""),
        }),
      ),
    })
      .then((response) => response.ok)
      .catch(() => false);

    const emailData = new FormData(form);
    emailData.append("access_key", WEB3FORMS_ACCESS_KEY);
    emailData.append("subject", "New Inquiry from Deetzo Website");
    emailData.append("from_name", "Deetzo Website");
    const attribution = readAttribution();
    for (const [field, key] of ATTRIBUTION_FIELDS) {
      const value = attribution[key];
      if (value) emailData.append(field, value);
    }
    const email = fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: emailData,
    })
      .then(async (response) => {
        const result = (await response.json().catch(() => ({}))) as {
          success?: boolean;
        };
        return result.success === true;
      })
      .catch(() => false);

    try {
      const [inCrm, mailed] = await Promise.all([lead, email]);
      if (inCrm) {
        setInAccount(true);
        setSubmitted(true);
      } else if (mailed) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again or email us directly.");
      }
    } catch {
      setError("Network error. Please try again or email us at support@deetzo.com");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Header */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground">
                Get in touch
              </h1>
              <p className="mt-5 text-lg text-muted">
                Have questions? Want a demo? We&apos;d love to hear from you.
                Our team typically responds within one business day.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Let&apos;s talk about your business
                </h2>
                <p className="text-muted mb-8">
                  Whether you&apos;re exploring Deetzo for the first time or ready to
                  get started, we&apos;re here to help you find the right solution.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        Email
                      </div>
                      <a
                        href="mailto:support@deetzo.com"
                        className="text-sm text-muted hover:text-primary"
                      >
                        support@deetzo.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        Phone
                      </div>
                      <a href={PHONE_TEL} className="text-sm text-muted hover:text-primary">
                        {PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-[#25D366]/10 flex items-center justify-center shrink-0">
                      <MessageSquare className="h-5 w-5 text-[#128C7E]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        WhatsApp
                      </div>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted hover:text-primary"
                      >
                        Message us on WhatsApp
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        Office
                      </div>
                      <div className="text-sm text-muted">
                        Finscape Innovation
                        <br />
                        Ahmedabad, Gujarat, India
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        Business Hours
                      </div>
                      <div className="text-sm text-muted">
                        Mon - Sat, 10:00 AM - 7:00 PM IST
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="text-sm font-semibold text-foreground mb-3">Follow Deetzo</div>
                  <SocialLinks />
                </div>

                {/* Quick options */}
                <div className="mt-10 p-5 bg-surface rounded-xl border border-slate-100">
                  <h3 className="text-sm font-semibold text-foreground mb-3">
                    Quick options
                  </h3>
                  <div className="space-y-2">
                    {[
                      ["Product Demo", "Book a 30-min product demo"],
                      ["Custom Pricing", "Get a custom pricing quote"],
                      ["Implementation", "Talk to our implementation team"],
                    ].map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => {
                          setInterest(value);
                          document.getElementById("interest")?.focus();
                        }}
                        className="flex w-full items-center gap-2 text-left text-sm text-muted hover:text-primary"
                      >
                        <MessageSquare className="h-4 w-4 text-primary" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <AnimatedSection delay={0.1}>
                <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        Thank you for reaching out!
                      </h3>
                      <p className="text-muted">
                        {inAccount
                          ? "Your enquiry is in the Deetzo account. We will reply within one business day."
                          : "We received your message by email. We will reply within one business day."}
                      </p>
                    </div>
                  ) : (
                    <form id="enquiry-form" onSubmit={handleSubmit} className="space-y-6">
                      {/* Honeypot for spam prevention */}
                      <input type="checkbox" name="botcheck" className="hidden" />

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="first_name" className="block text-sm font-medium text-foreground mb-1.5">
                            First Name *
                          </label>
                          <input
                            id="first_name"
                            type="text"
                            name="first_name"
                            required
                            autoComplete="given-name"
                            {...validated("first_name")}
                            onChange={(e) => revalidateIfFlagged("first_name", e.target.value)}
                            placeholder="Priya"
                          />
                          {fieldErrorNode("first_name")}
                        </div>
                        <div>
                          <label htmlFor="last_name" className="block text-sm font-medium text-foreground mb-1.5">
                            Last Name *
                          </label>
                          <input
                            id="last_name"
                            type="text"
                            name="last_name"
                            required
                            autoComplete="family-name"
                            {...validated("last_name")}
                            onChange={(e) => revalidateIfFlagged("last_name", e.target.value)}
                            placeholder="Mehta"
                          />
                          {fieldErrorNode("last_name")}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                          Work Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          required
                          autoComplete="email"
                          {...validated("email")}
                          onChange={(e) => revalidateIfFlagged("email", e.target.value)}
                          placeholder="priya@yourcompany.in"
                        />
                        {fieldErrorNode("email")}
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-foreground mb-1.5">
                          Company Name
                        </label>
                        <input
                          id="company"
                          type="text"
                          name="company"
                          autoComplete="organization"
                          className={fieldClass("company")}
                          placeholder="Your company name"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">
                          Phone number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          required
                          autoComplete="tel"
                          inputMode="tel"
                          {...validated("phone")}
                          onChange={(e) => revalidateIfFlagged("phone", e.target.value)}
                          placeholder="10-digit mobile number"
                        />
                        {fieldErrorNode("phone")}
                      </div>

                      <div>
                        <label htmlFor="interest" className="block text-sm font-medium text-foreground mb-1.5">
                          What are you interested in? *
                        </label>
                        <select
                          id="interest"
                          name="interest"
                          required
                          value={interest}
                          onChange={(e) => {
                            setInterest(e.target.value);
                            revalidateIfFlagged("interest", e.target.value);
                          }}
                          {...validated("interest")}
                        >
                          <option value="">Select an option</option>
                          <option value="Product Demo">Product Demo</option>
                          <option value="Free Trial">Free Trial</option>
                          <option value="Custom Pricing">Custom Pricing</option>
                          <option value="Technical Support">Technical Support</option>
                          <option value="Implementation">Implementation</option>
                          <option value="Partnership">Partnership</option>
                          <option value="Other">Other</option>
                        </select>
                        {fieldErrorNode("interest")}
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={4}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            revalidateIfFlagged("message", e.target.value);
                          }}
                          {...validated("message")}
                          className={fieldClass("message", "resize-none")}
                          placeholder="Tell us about your business and what you're looking for..."
                        />
                        {fieldErrorNode("message")}
                      </div>

                      {/*
                        Submit failures are announced (role="alert") and focused
                        (see the effect above). The ring uses focus:, not
                        focus-visible:, because focus arrives programmatically
                        and not every browser counts that as focus-visible.
                      */}
                      {error && (
                        <div
                          ref={errorRef}
                          role="alert"
                          tabIndex={-1}
                          className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 outline-none focus:ring-2 focus:ring-red-300"
                        >
                          {error}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-base font-semibold text-white hover:bg-primary-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </button>

                      <p className="text-xs text-center text-muted">
                        By submitting this form, you agree to our{" "}
                        <Link href="/privacy" className="text-primary hover:underline">
                          Privacy Policy
                        </Link>{" "}
                        and{" "}
                        <Link href="/terms" className="text-primary hover:underline">
                          Terms of Service
                        </Link>
                        .
                      </p>
                    </form>
                  )}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactPageInner />
    </Suspense>
  );
}
