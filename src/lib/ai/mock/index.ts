import type { Site, Tone } from "@/lib/site/types";
import type { AIProvider, EditResult, GenerateResult } from "@/lib/ai/provider";
import { classifyInput, nameFromDomain, domainKeywords, titleCase } from "./classify-input";
import { inferBusinessType } from "./infer-business";
import { PRESETS, buildSections } from "./presets";
import { parseCommand, applyOperation } from "./parse-command";
import { sleep, jitter, streamWords } from "./delay";

const BUSINESS_LABELS: Record<string, string> = {
  plumber: "plumbing service",
  restaurant: "restaurant",
  photographer: "photography studio",
  fitness: "fitness studio",
  salon: "salon",
  cafe: "café",
  lawyer: "law firm",
  startup: "product",
  generic: "business",
};

const FRIENDLY_BY_DEFAULT = new Set(["cafe", "salon", "fitness"]);

const REPLY_PREFIXES = ["Done — ", "Got it — ", "Sure — ", "All set — "];

export const mockProvider: AIProvider = {
  classifyInput,

  async generateSite(input: string): Promise<GenerateResult> {
    const classification = classifyInput(input);

    let name: string | undefined;
    let keywords = input;
    switch (classification.kind) {
      case "instagram":
        name = titleCase(classification.handle.replace(/[._]+/g, " "));
        keywords = domainKeywords(classification.handle);
        break;
      case "url":
        name = nameFromDomain(classification.domain);
        keywords = domainKeywords(classification.domain);
        break;
      case "businessName":
        name = classification.name;
        break;
      case "description": {
        const named = input.match(/(?:called|named)\s+["'“]?([\w&'’ -]+?)["'”]?(?:[,.]|$)/i);
        if (named) name = titleCase(named[1].trim());
        break;
      }
    }

    const businessType = inferBusinessType(keywords);
    const preset = PRESETS[businessType];
    const businessName = name ?? preset.defaultName;

    let tone: Tone = FRIENDLY_BY_DEFAULT.has(businessType)
      ? "friendly"
      : "professional";
    if (/\b(fun|playful|friendly|casual|quirky)\b/i.test(input)) tone = "friendly";
    if (/\b(professional|formal|serious|premium|upscale)\b/i.test(input)) tone = "professional";

    const site: Site = {
      meta: {
        businessName,
        businessType,
        tagline: preset.copy[tone].tagline,
        tone,
      },
      theme: { ...preset.theme },
      sections: buildSections(preset, tone, businessName),
    };

    // Matches the staged progress UI on /new — keep them roughly in sync.
    await sleep(2600);

    const sectionList = site.sections
      .filter((s) => s.type !== "footer")
      .map((s) => s.type)
      .join(", ");
    const sourceNote =
      classification.kind === "url"
        ? `Based on ${classification.domain}, `
        : classification.kind === "instagram"
          ? `Based on @${classification.handle}, `
          : "";
    const summary = `${sourceNote}I put together a first draft for ${businessName} — a ${BUSINESS_LABELS[businessType]} site with ${sectionList} sections and a ${tone} voice. Tell me what to change, or click any element in the preview to edit it directly.`;

    return { site, summary };
  },

  async applyEdit(site, command, targetElementId): Promise<EditResult> {
    await sleep(jitter(500, 900));

    const target = targetElementId
      ? {
          sectionId: targetElementId.split(":")[0],
          field: targetElementId.split(":")[1],
        }
      : undefined;

    const op = parseCommand(site, command, target);
    if (op.kind === "unknown") {
      return { site, reply: op.reply, affectedIds: [] };
    }

    const { site: next, affectedIds } = applyOperation(site, op);
    const prefix =
      REPLY_PREFIXES[Math.floor(Math.random() * REPLY_PREFIXES.length)];
    return { site: next, reply: `${prefix}${op.description}.`, affectedIds };
  },

  streamText: streamWords,
};
