import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Site } from "@/lib/site/types";
import { ai } from "@/lib/ai";
import { uid } from "@/lib/site/factories";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  /** Set when the message came from the element command box. */
  elementLabel?: string;
}

const HISTORY_LIMIT = 20;

interface SiteStore {
  site: Site | null;
  chatMessages: ChatMessage[];

  // Transient UI state — never persisted.
  hasHydrated: boolean;
  isGenerating: boolean;
  isEditing: boolean;
  streamingText: string | null;
  selectMode: boolean;
  selectedElementId: string | null;
  flashIds: string[];
  history: Site[];

  generate(input: string): Promise<void>;
  sendEdit(command: string, opts?: { elementId: string; label: string }): Promise<void>;
  undo(): boolean;
  reset(): void;
  setSelectMode(on: boolean): void;
  setSelectedElement(id: string | null): void;
}

export const useSiteStore = create<SiteStore>()(
  persist(
    (set, get) => ({
      site: null,
      chatMessages: [],
      hasHydrated: false,
      isGenerating: false,
      isEditing: false,
      streamingText: null,
      selectMode: false,
      selectedElementId: null,
      flashIds: [],
      history: [],

      async generate(input: string) {
        set({
          isGenerating: true,
          site: null,
          chatMessages: [],
          history: [],
          selectedElementId: null,
          selectMode: false,
        });
        const { site, summary } = await ai.generateSite(input);
        set({
          site,
          isGenerating: false,
          chatMessages: [{ id: uid(), role: "assistant", content: summary }],
        });
      },

      async sendEdit(command, opts) {
        const { site, isEditing } = get();
        if (!site || isEditing || !command.trim()) return;

        const userMessage: ChatMessage = {
          id: uid(),
          role: "user",
          content: command,
          elementLabel: opts?.label,
        };
        set((s) => ({
          isEditing: true,
          chatMessages: [...s.chatMessages, userMessage],
          selectedElementId: null,
        }));

        const result = await ai.applyEdit(site, command, opts?.elementId);

        if (result.site !== site) {
          set((s) => ({
            history: [...s.history.slice(-(HISTORY_LIMIT - 1)), site],
            site: result.site,
            flashIds: result.affectedIds,
          }));
          if (result.affectedIds.length > 0) {
            setTimeout(() => set({ flashIds: [] }), 1200);
          }
        }

        set({ streamingText: "" });
        let acc = "";
        for await (const chunk of ai.streamText(result.reply)) {
          acc += chunk;
          set({ streamingText: acc });
        }
        set((s) => ({
          streamingText: null,
          isEditing: false,
          chatMessages: [
            ...s.chatMessages,
            { id: uid(), role: "assistant", content: result.reply },
          ],
        }));
      },

      undo() {
        const { history } = get();
        if (history.length === 0) return false;
        const prev = history[history.length - 1];
        set({ site: prev, history: history.slice(0, -1), selectedElementId: null });
        return true;
      },

      reset() {
        set({
          site: null,
          chatMessages: [],
          history: [],
          selectedElementId: null,
          selectMode: false,
          streamingText: null,
          isEditing: false,
          isGenerating: false,
        });
      },

      setSelectMode(on) {
        set({ selectMode: on, selectedElementId: null });
      },

      setSelectedElement(id) {
        set({ selectedElementId: id });
      },
    }),
    {
      name: "wg-site",
      partialize: (s) => ({ site: s.site, chatMessages: s.chatMessages }),
    }
  )
);

// The persist API only exists where storage does (the browser).
if (typeof window !== "undefined") {
  useSiteStore.persist.onFinishHydration(() => {
    useSiteStore.setState({ hasHydrated: true });
  });
  // Covers the case where hydration finished before the listener attached.
  if (useSiteStore.persist.hasHydrated()) {
    useSiteStore.setState({ hasHydrated: true });
  }
}
