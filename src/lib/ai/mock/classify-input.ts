import type { InputClassification } from "@/lib/ai/provider";

const INSTAGRAM_URL = /instagram\.com\/([\w.]+)/i;
const HANDLE = /^@([\w.]+)$/;
const URL_LIKE = /^(https?:\/\/)?(www\.)?([\w-]+(\.[\w-]+)+)(\/\S*)?$/i;

export function classifyInput(raw: string): InputClassification {
  const text = raw.trim();

  const igUrl = text.match(INSTAGRAM_URL);
  if (igUrl) return { kind: "instagram", handle: igUrl[1] };

  const handle = text.match(HANDLE);
  if (handle) return { kind: "instagram", handle: handle[1] };

  const url = text.match(URL_LIKE);
  if (url) return { kind: "url", domain: url[3].toLowerCase() };

  const words = text.split(/\s+/);
  const looksLikeName =
    words.length <= 5 &&
    !/\b(i|we|my|our|need|want|for|website|site)\b/i.test(text);
  if (looksLikeName && text.length > 1) {
    return { kind: "businessName", name: titleCase(text) };
  }

  return { kind: "description" };
}

export function titleCase(text: string): string {
  return text
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** "joes-plumbing.com" -> "Joes Plumbing"; "lenscraft.studio" -> "Lenscraft" */
export function nameFromDomain(domain: string): string {
  const base = domain.split(".")[0];
  return titleCase(base.replace(/[-_]+/g, " "));
}

/** "lenscraft.studio" -> "lenscraft studio" (for keyword matching). */
export function domainKeywords(domainOrHandle: string): string {
  return domainOrHandle.replace(/[-_.]+/g, " ").toLowerCase();
}
