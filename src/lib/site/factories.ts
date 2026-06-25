export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

const FIELD_LABELS: Record<string, string> = {
  headline: "headline",
  subheadline: "subheadline",
  ctaLabel: "button",
  title: "title",
  body: "text",
  text: "text",
  email: "email",
  phone: "phone",
  buttonLabel: "button",
};

const SECTION_LABELS: Record<string, string> = {
  hero: "Hero",
  features: "Features",
  about: "About",
  gallery: "Gallery",
  testimonials: "Testimonials",
  contact: "Contact",
  footer: "Footer",
};

/** "Hero headline" from an element id, given the section's type. */
export function humanizeElement(sectionType: string, field?: string): string {
  const section = SECTION_LABELS[sectionType] ?? sectionType;
  if (!field) return `${section} section`;
  return `${section} ${FIELD_LABELS[field] ?? field}`;
}
