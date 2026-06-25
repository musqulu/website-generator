"use client";

import type { Site } from "@/lib/site/types";
import { shiftLightness } from "@/lib/ai/mock/colors";
import { SectionRenderer } from "./section-renderer";
import { AnimatePresence, motion } from "motion/react";
import type { CSSProperties } from "react";

const RADII: Record<Site["theme"]["radius"], string> = {
  none: "0px",
  md: "0.625rem",
  xl: "1.25rem",
};

export function SitePreview({ site }: { site: Site }) {
  const { theme } = site;

  const vars = {
    "--site-primary": theme.primaryColor,
    "--site-primary-dark": shiftLightness(theme.primaryColor, -0.14),
    "--site-bg": theme.backgroundColor,
    "--site-text": theme.textColor,
    "--site-radius": RADII[theme.radius],
    fontFamily: theme.font === "serif" ? "var(--font-serif)" : "var(--font-sans)",
    backgroundColor: theme.backgroundColor,
    color: theme.textColor,
  } as CSSProperties;

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b bg-neutral-50 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-400/80" />
        <span className="size-2.5 rounded-full bg-amber-400/80" />
        <span className="size-2.5 rounded-full bg-green-400/80" />
        <div className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-neutral-400 ring-1 ring-neutral-200">
          {site.meta.businessName.toLowerCase().replace(/[^a-z0-9]+/g, "")}.com
        </div>
      </div>

      <div className="transition-colors duration-500" style={vars}>
        <AnimatePresence initial={false}>
          {site.sections.map((section) => (
            <motion.div
              key={section.id}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{ overflow: "hidden" }}
            >
              <SectionRenderer section={section} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
