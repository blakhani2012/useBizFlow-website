import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { SocialLinks } from "@/components/SiteContact";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/social";

const details = [
  {
    label: "Email",
    icon: Mail,
    content: (
      <a href="mailto:support@deetzo.com" className="text-sm text-muted hover:text-primary">
        support@deetzo.com
      </a>
    ),
  },
  {
    label: "Phone",
    icon: Phone,
    content: (
      <a href={PHONE_TEL} className="text-sm text-muted hover:text-primary">
        {PHONE_DISPLAY}
      </a>
    ),
  },
  {
    label: "WhatsApp",
    icon: MessageSquare,
    content: (
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-muted hover:text-primary"
      >
        Message us on WhatsApp
      </a>
    ),
  },
  {
    label: "Office",
    icon: MapPin,
    content: (
      <p className="text-sm text-muted">
        Finscape Innovation
        <br />
        Ahmedabad, Gujarat, India
      </p>
    ),
  },
  {
    label: "Business Hours",
    icon: Clock,
    content: <p className="text-sm text-muted">Mon – Sat, 10:00 AM – 7:00 PM IST</p>,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground">
              Get in touch
            </h1>
            <p className="mt-5 text-lg text-muted">
              Book a free 30-minute Deetzo demo, ask about modules and pricing,
              or get support. Email support@deetzo.com or call {PHONE_DISPLAY}.
              We typically respond within one business day.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                How to contact Deetzo
              </h2>
              <p className="text-muted mb-8">
                Deetzo is built by Finscape Innovation in Ahmedabad. Use the
                form, email, phone, or WhatsApp — the same team answers all of
                them.
              </p>

              <div className="space-y-6">
                {details.map(({ label, icon: Icon, content }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon
                        className={`h-5 w-5 ${label === "WhatsApp" ? "text-[#128C7E]" : "text-primary"}`}
                      />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">{label}</div>
                      {content}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <div className="text-sm font-semibold text-foreground mb-3">
                  Follow Deetzo
                </div>
                <SocialLinks />
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
