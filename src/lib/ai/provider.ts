import type { Site } from "@/lib/site/types";

export type InputClassification =
  | { kind: "instagram"; handle: string }
  | { kind: "url"; domain: string }
  | { kind: "businessName"; name: string }
  | { kind: "description" };

export interface GenerateResult {
  site: Site;
  /** First assistant message shown in the editor chat. */
  summary: string;
}

export interface EditResult {
  site: Site;
  reply: string;
  /** Element ids to flash-highlight in the preview. */
  affectedIds: string[];
}

/**
 * The single seam between the UI and the AI.
 *
 * Today this is implemented by a deterministic local mock (lib/ai/mock).
 * To connect a real LLM, add a provider that implements this interface by
 * calling API routes (e.g. /api/ai/generate, /api/ai/edit backed by the
 * Anthropic SDK with structured outputs against the Site schema) and swap
 * the export in lib/ai/index.ts. Nothing else in the app changes: the UI
 * only consumes promises and an async text generator.
 */
export interface AIProvider {
  classifyInput(raw: string): InputClassification;
  generateSite(input: string): Promise<GenerateResult>;
  applyEdit(
    site: Site,
    command: string,
    targetElementId?: string
  ): Promise<EditResult>;
  /** Word-chunked stream used by the chat UI for typing realism. */
  streamText(text: string): AsyncGenerator<string>;
}
