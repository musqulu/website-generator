import type { ContactSection } from "@/lib/site/types";
import { Mail, Phone } from "lucide-react";

export function Contact({ section }: { section: ContactSection }) {
  const { title, body, email, phone, buttonLabel } = section.props;

  return (
    <section
      data-element-id={section.id}
      data-element-label="Contact section"
      className="px-10 py-20"
    >
      <div
        className="mx-auto max-w-2xl px-8 py-12 text-center text-white"
        style={{
          borderRadius: "var(--site-radius)",
          background:
            "linear-gradient(135deg, var(--site-primary), var(--site-primary-dark))",
        }}
      >
        <h2
          data-element-id={`${section.id}:title`}
          data-element-label="Contact title"
          className="text-3xl font-semibold tracking-tight"
        >
          {title}
        </h2>
        <p
          data-element-id={`${section.id}:body`}
          data-element-label="Contact text"
          className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-white/85"
        >
          {body}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/90">
          <span className="inline-flex items-center gap-1.5">
            <Mail className="size-3.5" />
            <span data-element-id={`${section.id}:email`} data-element-label="Contact email">
              {email}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Phone className="size-3.5" />
            <span data-element-id={`${section.id}:phone`} data-element-label="Contact phone">
              {phone}
            </span>
          </span>
        </div>
        <span
          data-element-id={`${section.id}:buttonLabel`}
          data-element-label="Contact button"
          className="mt-8 inline-block bg-white px-6 py-3 text-sm font-semibold shadow-sm"
          style={{ color: "var(--site-primary)", borderRadius: "var(--site-radius)" }}
        >
          {buttonLabel}
        </span>
      </div>
    </section>
  );
}
