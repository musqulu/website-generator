"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MousePointerClick } from "lucide-react";
import { useSiteStore } from "@/lib/store/use-site-store";
import { SitePreview } from "@/components/preview/site-preview";
import { EditorToolbar } from "./editor-toolbar";
import { ChatSidebar } from "./chat-sidebar";
import { SelectionLayer } from "./selection-layer";

export function EditorShell() {
  const site = useSiteStore((s) => s.site);
  const selectMode = useSiteStore((s) => s.selectMode);
  const setSelectMode = useSiteStore((s) => s.setSelectMode);
  const selectedElementId = useSiteStore((s) => s.selectedElementId);
  const setSelectedElement = useSiteStore((s) => s.setSelectedElement);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const typing =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      if (e.key === "Escape") {
        if (selectedElementId) setSelectedElement(null);
        else if (selectMode) setSelectMode(false);
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        setSelectMode(!selectMode);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectMode, selectedElementId, setSelectMode, setSelectedElement]);

  if (!site) return null;

  return (
    <div className="flex h-screen flex-col">
      <EditorToolbar />
      <div className="flex min-h-0 flex-1">
        <div className="relative min-w-0 flex-1 overflow-y-auto bg-neutral-100/80 dark:bg-neutral-900">
          <div className="mx-auto max-w-5xl px-6 py-8">
            <SelectionLayer>
              <SitePreview site={site} />
            </SelectionLayer>
          </div>

          {/* Select-mode hint */}
          <AnimatePresence>
            {selectMode && !selectedElementId && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="pointer-events-none sticky bottom-4 z-40 mx-auto flex w-fit items-center gap-2 rounded-full border bg-background/95 px-4 py-2 text-xs text-muted-foreground shadow-md backdrop-blur"
              >
                <MousePointerClick className="size-3.5 text-sky-500" />
                Click any element to describe a change · Esc to exit
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <ChatSidebar />
      </div>
    </div>
  );
}
