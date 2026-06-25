import type { Section } from "@/lib/site/types";
import { Hero } from "./sections/hero";
import { Features } from "./sections/features";
import { About } from "./sections/about";
import { Gallery } from "./sections/gallery";
import { Testimonials } from "./sections/testimonials";
import { Contact } from "./sections/contact";
import { Footer } from "./sections/footer";

export function SectionRenderer({ section }: { section: Section }) {
  switch (section.type) {
    case "hero":
      return <Hero section={section} />;
    case "features":
      return <Features section={section} />;
    case "about":
      return <About section={section} />;
    case "gallery":
      return <Gallery section={section} />;
    case "testimonials":
      return <Testimonials section={section} />;
    case "contact":
      return <Contact section={section} />;
    case "footer":
      return <Footer section={section} />;
  }
}
