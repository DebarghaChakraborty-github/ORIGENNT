/** Public company contact details (was the CONFIG object in index.html). */
export const site = {
  name: "ORIGENNT",
  legalName: "ORIGENNT Private Limited",
  url: "https://origennt.com",
  whatsappNumber: "919861168291",
  whatsappMessage: "Hi ORIGENNT, I checked your profile and would like to discuss a business requirement.",
  /** "Apply via Google Form" on /insights. Blank until the real form (or a DB-backed form) exists — decision D9. */
  diagnosticFormUrl: "" as string,
  socials: {
    linkedin: "https://in.linkedin.com/company/origennt",
    instagram: "https://www.instagram.com/origennt/",
  },
} as const;

export function whatsappUrl(message: string = site.whatsappMessage): string {
  const number = site.whatsappNumber.replace(/[^\d]/g, "");
  if (!number) return "#";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
