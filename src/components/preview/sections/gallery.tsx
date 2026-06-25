import type { GallerySection } from "@/lib/site/types";

export function Gallery({ section }: { section: GallerySection }) {
  const { title, items } = section.props;

  return (
    <section
      data-element-id={section.id}
      data-element-label="Gallery section"
      className="px-10 py-20"
    >
      <h2
        data-element-id={`${section.id}:title`}
        data-element-label="Gallery title"
        className="text-center text-3xl font-semibold tracking-tight"
      >
        {title}
      </h2>
      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="relative aspect-square overflow-hidden"
            style={{
              borderRadius: "var(--site-radius)",
              background: `linear-gradient(150deg, hsl(${item.hue} 55% 80%), hsl(${(item.hue + 45) % 360} 45% 55%))`,
            }}
          >
            <span className="absolute bottom-3 left-3 text-xs font-medium text-white/90 drop-shadow-sm">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
