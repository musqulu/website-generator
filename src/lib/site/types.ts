export type BusinessType =
  | "plumber"
  | "restaurant"
  | "photographer"
  | "fitness"
  | "salon"
  | "cafe"
  | "lawyer"
  | "startup"
  | "generic";

export type Tone = "professional" | "friendly";

export interface SiteTheme {
  /** Hex color driving --site-primary on the preview root */
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  font: "sans" | "serif";
  radius: "none" | "md" | "xl";
  mode: "light" | "dark";
}

export interface SiteMeta {
  businessName: string;
  businessType: BusinessType;
  tagline: string;
  tone: Tone;
}

export type SectionType =
  | "hero"
  | "features"
  | "about"
  | "gallery"
  | "testimonials"
  | "contact"
  | "footer";

interface BaseSection {
  id: string;
  type: SectionType;
}

export interface HeroSection extends BaseSection {
  type: "hero";
  props: {
    headline: string;
    subheadline: string;
    ctaLabel: string;
    align: "left" | "center";
  };
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesSection extends BaseSection {
  type: "features";
  props: { title: string; items: FeatureItem[] };
}

export interface AboutSection extends BaseSection {
  type: "about";
  props: { title: string; body: string; imageHue: number };
}

export interface GalleryItem {
  id: string;
  label: string;
  hue: number;
}

export interface GallerySection extends BaseSection {
  type: "gallery";
  props: { title: string; items: GalleryItem[] };
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface TestimonialsSection extends BaseSection {
  type: "testimonials";
  props: { title: string; items: TestimonialItem[] };
}

export interface ContactSection extends BaseSection {
  type: "contact";
  props: {
    title: string;
    body: string;
    email: string;
    phone: string;
    buttonLabel: string;
  };
}

export interface FooterSection extends BaseSection {
  type: "footer";
  props: { text: string; links: string[] };
}

export type Section =
  | HeroSection
  | FeaturesSection
  | AboutSection
  | GallerySection
  | TestimonialsSection
  | ContactSection
  | FooterSection;

export interface Site {
  meta: SiteMeta;
  theme: SiteTheme;
  sections: Section[];
}

/**
 * Element ids address either a whole section ("<sectionId>") or a single
 * field within it ("<sectionId>:<field>"), e.g. "a1b2:headline".
 */
export interface ElementTarget {
  sectionId: string;
  field?: string;
}

export function parseElementId(elementId: string): ElementTarget {
  const [sectionId, field] = elementId.split(":");
  return { sectionId, field };
}
