import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, socialLinks, WHATSAPP_URL } from "@/lib/social";

function BrandIcon({ name }: { name: "LinkedIn" | "X" | "Instagram" | "WhatsApp" }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true as const,
    className: "h-4 w-4",
  };
  if (name === "LinkedIn") {
    return (
      <svg {...common}>
        <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.1c.5-1 1.8-2.1 3.8-2.1 4.1 0 4.8 2.7 4.8 6.2V24h-4v-7.7c0-1.8 0-4.1-2.5-4.1s-2.9 2-2.9 4V24h-4V8.5z" />
      </svg>
    );
  }
  if (name === "X") {
    return (
      <svg {...common}>
        <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.22-6.82-5.97 6.82H1.66l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
      </svg>
    );
  }
  if (name === "Instagram") {
    return (
      <svg {...common}>
        <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.2 0-3.5 0-4.8.1-1 .1-1.6.2-2 .4-.5.2-.8.4-1.1.7-.3.3-.5.6-.7 1.1-.2.4-.3 1-.4 2-.1 1.2-.1 1.6-.1 4.8s0 3.5.1 4.8c.1 1 .2 1.6.4 2 .2.5.4.8.7 1.1.3.3.6.5 1.1.7.4.2 1 .3 2 .4 1.2.1 1.6.1 4.8.1s3.5 0 4.8-.1c1-.1 1.6-.2 2-.4.5-.2.8-.4 1.1-.7.3-.3.5-.6.7-1.1.2-.4.3-1 .4-2 .1-1.2.1-1.6.1-4.8s0-3.5-.1-4.8c-.1-1-.2-1.6-.4-2-.2-.5-.4-.8-.7-1.1-.3-.3-.6-.5-1.1-.7-.4-.2-1-.3-2-.4-1.2-.1-1.6-.1-4.8-.1zm0 3.1a4.9 4.9 0 110 9.8 4.9 4.9 0 010-9.8zm0 1.8a3.1 3.1 0 100 6.2 3.1 3.1 0 000-6.2zm6.2-2.3a1.1 1.1 0 11-2.3 0 1.1 1.1 0 012.3 0z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M20.5 3.5A11.5 11.5 0 003.2 17.3L2 22l4.8-1.2A11.5 11.5 0 1020.5 3.5zm-8.5 17.6a9.6 9.6 0 01-4.9-1.3l-.4-.2-2.9.8.8-2.8-.2-.4a9.6 9.6 0 1112.6-9.1 9.6 9.6 0 01-5 12.9zm5.3-7.2c-.3-.1-1.7-.8-1.9-.9s-.4-.1-.6.2-.7.9-.9 1.1-.3.2-.6.1a7.8 7.8 0 01-2.3-1.4 8.6 8.6 0 01-1.6-2c-.2-.3 0-.4.1-.6l.4-.5.2-.3a1.7 1.7 0 00.2-.4.5.5 0 000-.4c0-.1-.6-1.5-.8-2s-.4-.5-.6-.5h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4.1 15 15 0 002.2.8 5.3 5.3 0 002.4.2 4 4 0 002.6-1.8 3.2 3.2 0 00.2-1.8c-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function SocialLinks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const color =
    tone === "dark"
      ? "border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white"
      : "border-slate-200 text-muted hover:border-primary/40 hover:text-primary";
  return (
    <div className="flex items-center gap-2">
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          aria-label={link.name}
          {...external}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${color}`}
        >
          <BrandIcon name={link.name} />
        </a>
      ))}
    </div>
  );
}

/** Call and WhatsApp, fixed on every page. */
export function DirectContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
      <a
        href={PHONE_TEL}
        aria-label={`Call ${PHONE_DISPLAY}`}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white shadow-lg shadow-primary/30 hover:bg-primary-dark transition-colors"
      >
        <Phone className="h-4 w-4" />
        <span className="hidden sm:inline">Call</span>
      </a>
      <a
        href={WHATSAPP_URL}
        aria-label="WhatsApp Deetzo"
        {...external}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:bg-[#1ebe5d] transition-colors"
      >
        <BrandIcon name="WhatsApp" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
