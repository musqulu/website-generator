import type { AboutSection } from "@/lib/site/types";

export function About({ section }: { section: AboutSection }) {
  const { title, body, imageHue } = section.props;

  return (
    <section
      data-element-id={section.id}
      data-element-label="About section"
      className="px-10 py-20"
      style={{
        backgroundColor: "color-mix(in srgb, var(--site-text) 4%, var(--site-bg))",
      }}
    >
      <div className="mx-auto grid max-w-4xl items-center gap-12 md:grid-cols-2">
        <div>
          <h2
            data-element-id={`${section.id}:title`}
            data-element-label="About title"
            className="text-3xl font-semibold tracking-tight"
          >
            {title}
          </h2>
          <p
            data-element-id={`${section.id}:body`}
            data-element-label="About text"
            className="mt-5 text-pretty leading-relaxed opacity-75"
          >
            {body}
          </p>
        </div>
        <div
          className="aspect-[4/3] w-full"
          style={{
            borderRadius: "var(--site-radius)",
            background: `linear-gradient(140deg, hsl(${imageHue} 45% 78%), hsl(${(imageHue + 40) % 360} 40% 58%))`,
          }}
        />
      </div>
    </section>
  );
}
