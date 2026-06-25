import type { FooterSection } from "@/lib/site/types";

export function Footer({ section }: { section: FooterSection }) {
  const { text, links } = section.props;

  return (
    <footer
      data-element-id={section.id}
      data-element-label="Footer"
      className="px-10 py-10"
      style={{
        backgroundColor: "color-mix(in srgb, var(--site-text) 92%, var(--site-bg))",
        color: "var(--site-bg)",
      }}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 text-sm md:flex-row">
        <span
          data-element-id={`${section.id}:text`}
          data-element-label="Footer text"
          className="opacity-80"
        >
          {text}
        </span>
        <nav className="flex gap-6">
          {links.map((link) => (
            <span key={link} className="opacity-60 transition-opacity hover:opacity-100">
              {link}
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
