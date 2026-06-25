import type { AIProvider } from "./provider";
import { mockProvider } from "./mock";

/**
 * The active AI provider. To connect a real LLM, implement AIProvider with
 * fetch calls to server routes (see the note in ./provider.ts) and swap it
 * in here — the rest of the app is provider-agnostic.
 */
export const ai: AIProvider = mockProvider;
