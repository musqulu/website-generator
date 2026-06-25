import type {
  ElementTarget,
  Section,
  SectionType,
  Site,
  SiteTheme,
  Tone,
} from "@/lib/site/types";
import { uid } from "@/lib/site/factories";
import { NAMED_COLORS, shiftLightness, hexToHsl, hslToHex } from "./colors";
import { PRESETS, tonedProps } from "./presets";

export type EditOperation =
  | { kind: "theme"; patch: Partial<SiteTheme>; description: string }
  | {
      kind: "sectionProps";
      sectionId: string;
      patch: Record<string, unknown>;
      field?: string;
      description: string;
    }
  | { kind: "tone"; tone: Tone; description: string }
  | { kind: "addSection"; sectionType: SectionType; description: string }
  | { kind: "removeSection"; sectionId: string; description: string }
  | { kind: "unknown"; reply: string };

const SECTION_WORDS: Record<string, SectionType> = {
  hero: "hero",
  header: "hero",
  features: "features",
  feature: "features",
  services: "features",
  about: "about",
  gallery: "gallery",
  photos: "gallery",
  testimonials: "testimonials",
  reviews: "testimonials",
  contact: "contact",
  footer: "footer",
};

/** Text fields a free rewrite can land on, per section type, in priority order. */
const TEXT_FIELDS: Partial<Record<SectionType, string[]>> = {
  hero: ["headline", "subheadline", "ctaLabel"],
  features: ["title"],
  about: ["title", "body"],
  gallery: ["title"],
  testimonials: ["title"],
  contact: ["title", "body", "buttonLabel"],
  footer: ["text"],
};

function findSection(site: Site, type: SectionType): Section | undefined {
  return site.sections.find((s) => s.type === type);
}

function mentionedSection(text: string): SectionType | undefined {
  for (const [word, type] of Object.entries(SECTION_WORDS)) {
    if (new RegExp(`\\b${word}\\b`, "i").test(text)) return type;
  }
  return undefined;
}

function extractQuoted(text: string): string | undefined {
  const m = text.match(/["'“‘](.+?)["'”’]/);
  return m?.[1];
}

function shorten(text: string): string {
  const clause = text.split(/[,.;!?—-]/)[0].trim();
  if (clause && clause.split(" ").length <= 8) return clause;
  return text.split(" ").slice(0, 6).join(" ");
}

export function parseCommand(
  site: Site,
  raw: string,
  target?: ElementTarget
): EditOperation {
  const cmd = raw.trim();
  const lower = cmd.toLowerCase();
  const targetSection = target
    ? site.sections.find((s) => s.id === target.sectionId)
    : undefined;

  // --- dark / light mode -------------------------------------------------
  if (/\b(dark ?mode|night ?mode)\b/.test(lower) || /make (it|the site|everything) dark\b/.test(lower)) {
    return {
      kind: "theme",
      patch: { mode: "dark", backgroundColor: "#0c0a09", textColor: "#fafaf9" },
      description: "switched the site to dark mode",
    };
  }
  if (/\b(light ?mode)\b/.test(lower) || /make (it|the site|everything) light\b/.test(lower)) {
    return {
      kind: "theme",
      patch: { mode: "light", backgroundColor: "#ffffff", textColor: "#18181b" },
      description: "switched the site back to light mode",
    };
  }

  // --- explicit text set: "change the headline to X" ---------------------
  const textSet = cmd.match(
    /(?:change|set|update|make|rewrite)\s+(?:the\s+)?(headline|title|subheadline|tagline|cta|button)(?:\s+(?:text|label))?\s+(?:to(?:\s+say)?|say)\s+["'“‘]?(.+?)["'”’]?$/i
  );
  if (textSet) {
    const [, fieldWord, value] = textSet;
    const fieldMap: Record<string, { type: SectionType; field: string }> = {
      headline: { type: "hero", field: "headline" },
      subheadline: { type: "hero", field: "subheadline" },
      tagline: { type: "hero", field: "subheadline" },
      cta: { type: "hero", field: "ctaLabel" },
      button: { type: "hero", field: "ctaLabel" },
      title: { type: "hero", field: "headline" },
    };
    const { type } = fieldMap[fieldWord.toLowerCase()];
    let { field } = fieldMap[fieldWord.toLowerCase()];
    let section = findSection(site, type);
    // A selected element or a mentioned section refines where it lands.
    const mentioned = mentionedSection(lower.replace(textSet[0].toLowerCase(), ""));
    if (targetSection) {
      section = targetSection;
      if (fieldWord.toLowerCase() === "title" && "title" in targetSection.props) field = "title";
      if (target?.field && ["headline", "title"].includes(fieldWord.toLowerCase()) === false) field = target.field;
    } else if (mentioned && mentioned !== type) {
      const other = findSection(site, mentioned);
      if (other && "title" in other.props && fieldWord.toLowerCase() === "title") {
        section = other;
        field = "title";
      }
    }
    if (!section) return unknownOp();
    return {
      kind: "sectionProps",
      sectionId: section.id,
      patch: { [field]: value },
      field,
      description: `updated the ${fieldWord.toLowerCase()} to “${value}”`,
    };
  }

  // --- add / remove section ----------------------------------------------
  const add = lower.match(/\b(add|insert|include)\b/);
  const remove = lower.match(/\b(remove|delete|drop|hide|get rid of)\b/);
  if (add || remove) {
    const type = mentionedSection(lower);
    if (remove) {
      const section = type
        ? findSection(site, type)
        : /\b(this|it|that)\b/.test(lower)
          ? targetSection
          : undefined;
      if (section) {
        return {
          kind: "removeSection",
          sectionId: section.id,
          description: `removed the ${section.type} section`,
        };
      }
    }
    if (add && type) {
      if (findSection(site, type)) {
        return {
          kind: "unknown",
          reply: `There's already a ${type} section on the page. Want me to change it instead? Try “change the ${type} title to …”.`,
        };
      }
      return {
        kind: "addSection",
        sectionType: type,
        description: `added a ${type} section`,
      };
    }
  }

  // --- colors --------------------------------------------------------------
  const colorWord = Object.keys(NAMED_COLORS).find((c) =>
    new RegExp(`\\b${c}\\b`, "i").test(lower)
  );
  if (colorWord) {
    const hex = NAMED_COLORS[colorWord];
    if (/\bbackground\b/.test(lower)) {
      const { h } = hexToHsl(hex);
      const tint = hslToHex({ h, s: 0.35, l: 0.96 });
      return {
        kind: "theme",
        patch: { backgroundColor: tint },
        description: `gave the background a soft ${colorWord} tint`,
      };
    }
    return {
      kind: "theme",
      patch: { primaryColor: hex },
      description: `changed the accent color to ${colorWord}`,
    };
  }

  const darker = /\bdarker\b/.test(lower);
  const lighter = /\b(lighter|brighter)\b/.test(lower);
  if (darker || lighter) {
    const delta = darker ? -0.12 : 0.12;
    if (/\bbackground\b/.test(lower)) {
      return {
        kind: "theme",
        patch: { backgroundColor: shiftLightness(site.theme.backgroundColor, delta) },
        description: `made the background ${darker ? "darker" : "lighter"}`,
      };
    }
    return {
      kind: "theme",
      patch: { primaryColor: shiftLightness(site.theme.primaryColor, delta) },
      description: `made the main color ${darker ? "darker" : "lighter"}`,
    };
  }

  // --- typography & shape ---------------------------------------------------
  if (/\b(serif|elegant|editorial)\b/.test(lower)) {
    return { kind: "theme", patch: { font: "serif" }, description: "switched to a serif typeface for a more editorial feel" };
  }
  if (/\bsans\b|\b(modern|cleaner|simpler) (font|type)/.test(lower)) {
    return { kind: "theme", patch: { font: "sans" }, description: "switched to a clean sans-serif typeface" };
  }
  if (/\b(rounder|more rounded|softer)\b/.test(lower)) {
    const next = site.theme.radius === "none" ? "md" : "xl";
    return { kind: "theme", patch: { radius: next }, description: "softened the corners" };
  }
  if (/\b(sharper|square|squared|less rounded)\b/.test(lower)) {
    const next = site.theme.radius === "xl" ? "md" : "none";
    return { kind: "theme", patch: { radius: next }, description: "sharpened the corners" };
  }

  // --- hero alignment -------------------------------------------------------
  if (/\b(center|centre)\b/.test(lower) || /align.*left|left.*align/.test(lower)) {
    const hero = targetSection?.type === "hero" ? targetSection : findSection(site, "hero");
    if (hero) {
      const align = /\bleft\b/.test(lower) ? "left" : "center";
      return {
        kind: "sectionProps",
        sectionId: hero.id,
        patch: { align },
        description: `${align === "center" ? "centered" : "left-aligned"} the hero`,
      };
    }
  }

  // --- tone -------------------------------------------------------------------
  if (/\b(playful|friendly|casual|fun|warmer|relaxed|lighthearted)\b/.test(lower)) {
    return { kind: "tone", tone: "friendly", description: "rewrote the copy in a friendlier, more playful voice" };
  }
  if (/\b(professional|serious|formal|corporate|business-?like)\b/.test(lower)) {
    return { kind: "tone", tone: "professional", description: "rewrote the copy in a more professional voice" };
  }

  // --- element-scoped free rewrites ------------------------------------------
  if (targetSection) {
    const field =
      target?.field ?? TEXT_FIELDS[targetSection.type]?.[0];
    const props = targetSection.props as Record<string, unknown>;
    if (field && typeof props[field] === "string") {
      const current = props[field] as string;
      const quoted = extractQuoted(cmd);
      const say = cmd.match(/(?:say|read)\s+(.+)$/i);
      const value = quoted ?? say?.[1];
      if (value) {
        return {
          kind: "sectionProps",
          sectionId: targetSection.id,
          patch: { [field]: value },
          field,
          description: `updated it to “${value}”`,
        };
      }
      if (/\b(shorter|shorten|tighter|concise|punchier|snappier|catchier)\b/.test(lower)) {
        return {
          kind: "sectionProps",
          sectionId: targetSection.id,
          patch: { [field]: shorten(current) },
          field,
          description: "tightened it up",
        };
      }
      if (/\b(uppercase|all caps|capitalize)\b/.test(lower)) {
        return {
          kind: "sectionProps",
          sectionId: targetSection.id,
          patch: { [field]: current.toUpperCase() },
          field,
          description: "set it in all caps",
        };
      }
    }
  }

  return unknownOp();
}

function unknownOp(): EditOperation {
  return {
    kind: "unknown",
    reply:
      "I'm not sure how to do that yet — this demo understands a focused set of edits. Try something like “make the hero darker”, “change the headline to 'Hello world'”, “make it more playful”, or “add a gallery”.",
  };
}

export interface ApplyResult {
  site: Site;
  affectedIds: string[];
}

export function applyOperation(site: Site, op: EditOperation): ApplyResult {
  switch (op.kind) {
    case "theme":
      return { site: { ...site, theme: { ...site.theme, ...op.patch } }, affectedIds: [] };

    case "sectionProps": {
      const sections = site.sections.map((s) =>
        s.id === op.sectionId
          ? ({ ...s, props: { ...s.props, ...op.patch } } as Section)
          : s
      );
      const affected = op.field
        ? [`${op.sectionId}:${op.field}`]
        : [op.sectionId];
      return { site: { ...site, sections }, affectedIds: affected };
    }

    case "tone": {
      const preset = PRESETS[site.meta.businessType];
      const props = tonedProps(preset, op.tone, site.meta.businessName);
      const sections = site.sections.map((s) => {
        const next = props[s.type];
        if (!next) return s;
        // Keep ids and layout choices stable; only the copy changes.
        const keep: Record<string, unknown> = {};
        if (s.type === "hero") keep.align = (s.props as { align: string }).align;
        return { ...s, props: { ...next, ...keep } } as Section;
      });
      return {
        site: {
          ...site,
          meta: { ...site.meta, tone: op.tone, tagline: preset.copy[op.tone].tagline },
          sections,
        },
        affectedIds: sections.map((s) => s.id),
      };
    }

    case "addSection": {
      const preset = PRESETS[site.meta.businessType];
      const props =
        tonedProps(preset, site.meta.tone, site.meta.businessName)[op.sectionType] ??
        // Preset has no copy for this type (e.g. gallery on a plumber site):
        // borrow the generic-flavored fallback so the section never renders empty.
        fallbackProps(op.sectionType, preset.baseHue);
      const section = { id: uid(), type: op.sectionType, props } as Section;
      const sections = [...site.sections];
      const footerIdx = sections.findIndex((s) => s.type === "footer");
      const contactIdx = sections.findIndex((s) => s.type === "contact");
      const insertAt =
        op.sectionType === "hero"
          ? 0
          : contactIdx !== -1
            ? contactIdx
            : footerIdx !== -1
              ? footerIdx
              : sections.length;
      sections.splice(insertAt, 0, section);
      return { site: { ...site, sections }, affectedIds: [section.id] };
    }

    case "removeSection":
      return {
        site: { ...site, sections: site.sections.filter((s) => s.id !== op.sectionId) },
        affectedIds: [],
      };

    case "unknown":
      return { site, affectedIds: [] };
  }
}

function fallbackProps(type: SectionType, baseHue: number): Record<string, unknown> {
  switch (type) {
    case "gallery":
      return {
        title: "Gallery",
        items: ["Our work", "On the job", "Before & after", "The team", "Details", "More to come"].map(
          (label, i) => ({ id: uid(), label, hue: (baseHue + i * 18) % 360 })
        ),
      };
    default:
      return { title: "New section", body: "Tell me what this section should say." };
  }
}
