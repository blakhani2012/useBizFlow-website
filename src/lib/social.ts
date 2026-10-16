/** Public Deetzo profiles and the sales line. One place so the footer,
 *  contact page, and the floating buttons cannot drift apart. */
export const PHONE_E164 = "+919601276995";
export const PHONE_DISPLAY = "+91 96012 76995";
export const PHONE_TEL = `tel:${PHONE_E164}`;

export const WHATSAPP_URL = `https://wa.me/919601276995?text=${encodeURIComponent(
  "Hi, I would like to know more about Deetzo."
)}`;

export const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/deetzo/" },
  { name: "X", href: "https://x.com/deetzoerp" },
  { name: "Instagram", href: "https://www.instagram.com/deetzo" },
] as const;
