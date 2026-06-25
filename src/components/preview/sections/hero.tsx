import type { HeroSection } from "@/lib/site/types";
import { cn } from "@/lib/utils";

export function Hero({ section }: { section: HeroSection }) {
  const { headline, subheadline, ctaLabel, align } = section.props;
  const center = align === "center";

  return (
    <section
      data-element-id={section.id}
      data-element-label="Hero section"
      className={cn(
        "px-10 py-24 text-white",
        center ? "text-center" : "text-left"
      )}
      style={{
        background:
          "linear-gradient(135deg, var(--site-primary), var(--site-primary-dark))",
      }}
    >
      <div className={cn("mx-auto max-w-3xl", !center && "mx-0")}>
        <h1
          data-element-id={`${section.id}:headline`}
          data-element-label="Hero headline"
          className="text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl"
        >
          {headline}
        </h1>
        <p
          data-element-id={`${section.id}:subheadline`}
          data-element-label="Hero subheadline"
          className="mt-5 text-pretty text-lg leading-relaxed text-white/85"
        >
          {subheadline}
        </p>
        <div className={cn("mt-8 flex", center ? "justify-center" : "justify-start")}>
          <span
            data-element-id={`${section.id}:ctaLabel`}
            data-element-label="Hero button"
            className="inline-block bg-white px-6 py-3 text-sm font-semibold shadow-sm"
            style={{ color: "var(--site-primary)", borderRadius: "var(--site-radius)" }}
          >
            {ctaLabel}
          </span>
        </div>
      </div>
    </section>
  );
}
