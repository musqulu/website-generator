import type { TestimonialsSection } from "@/lib/site/types";

export function Testimonials({ section }: { section: TestimonialsSection }) {
  const { title, items } = section.props;

  return (
    <section
      data-element-id={section.id}
      data-element-label="Testimonials section"
      className="px-10 py-20"
      style={{
        backgroundColor: "color-mix(in srgb, var(--site-primary) 5%, var(--site-bg))",
      }}
    >
      <h2
        data-element-id={`${section.id}:title`}
        data-element-label="Testimonials title"
        className="text-center text-3xl font-semibold tracking-tight"
      >
        {title}
      </h2>
      <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
        {items.map((item) => (
          <figure
            key={item.id}
            className="border p-6"
            style={{
              borderRadius: "var(--site-radius)",
              backgroundColor: "var(--site-bg)",
              borderColor: "color-mix(in srgb, var(--site-text) 10%, transparent)",
            }}
          >
            <blockquote className="text-pretty leading-relaxed">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="font-semibold">{item.author}</span>
              <span className="opacity-60"> · {item.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
