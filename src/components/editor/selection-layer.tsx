"use client";

import {
  useCallback,
  useLayoutEffect,
  useState,
  useRef,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useSiteStore } from "@/lib/store/use-site-store";
import { ElementCommandBox } from "./element-command-box";

interface Box {
  id: string;
  label: string;
  top: number;
  left: number;
  width: number;
  height: number;
}

const COMMAND_BOX_WIDTH = 320;

export function SelectionLayer({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const site = useSiteStore((s) => s.site);
  const selectMode = useSiteStore((s) => s.selectMode);
  const selectedElementId = useSiteStore((s) => s.selectedElementId);
  const setSelectedElement = useSiteStore((s) => s.setSelectedElement);
  const sendEdit = useSiteStore((s) => s.sendEdit);
  const flashIds = useSiteStore((s) => s.flashIds);

  const [hovered, setHovered] = useState<Box | null>(null);
  const [selected, setSelected] = useState<{ box: Box; commandLeft: number } | null>(null);
  const [placeAbove, setPlaceAbove] = useState(false);
  const [flashBoxes, setFlashBoxes] = useState<Box[]>([]);

  const measure = useCallback((el: HTMLElement): Box => {
    const c = containerRef.current!.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return {
      id: el.dataset.elementId ?? "",
      label: el.dataset.elementLabel ?? "Element",
      top: r.top - c.top,
      left: r.left - c.left,
      width: r.width,
      height: r.height,
    };
  }, []);

  const resolve = (target: EventTarget | null): HTMLElement | null =>
    target instanceof Element
      ? (target.closest("[data-element-id]") as HTMLElement | null)
      : null;

  // Keep the selected outline in sync when the selection is cleared elsewhere
  // or when an edit reflows the layout under it. Measuring the DOM after
  // render requires a layout effect; setState here is the measurement pattern.
  useLayoutEffect(() => {
    const el = selectedElementId
      ? containerRef.current?.querySelector<HTMLElement>(
          `[data-element-id="${selectedElementId}"]`
        )
      : null;
    const next = el
      ? (() => {
          const box = measure(el);
          const width = containerRef.current?.clientWidth ?? COMMAND_BOX_WIDTH;
          return {
            box,
            commandLeft: Math.max(
              8,
              Math.min(box.left, width - COMMAND_BOX_WIDTH - 8)
            ),
          };
        })()
      : null;
    setSelected(next);
  }, [selectedElementId, site, measure]);

  // Measure flash targets after the edited site has rendered.
  useLayoutEffect(() => {
    const boxes = flashIds
      .map((id) =>
        containerRef.current?.querySelector<HTMLElement>(
          `[data-element-id="${id}"]`
        )
      )
      .filter((el): el is HTMLElement => Boolean(el))
      .map(measure);
    setFlashBoxes(boxes);
  }, [flashIds, measure]);

  function handleMouseOver(e: React.MouseEvent) {
    if (!selectMode) return;
    const el = resolve(e.target);
    setHovered(el ? measure(el) : null);
  }

  function handleClickCapture(e: React.MouseEvent) {
    if (!selectMode) return;
    e.preventDefault();
    e.stopPropagation();
    const el = resolve(e.target);
    if (!el) {
      setSelectedElement(null);
      return;
    }
    setPlaceAbove(el.getBoundingClientRect().bottom + 150 > window.innerHeight);
    setSelectedElement(el.dataset.elementId ?? null);
    setHovered(null);
  }

  const showHover =
    selectMode && hovered !== null && hovered.id !== selectedElementId;

  return (
    <div
      ref={containerRef}
      className={cn("relative", selectMode && "cursor-crosshair select-none")}
      onMouseOver={handleMouseOver}
      onMouseLeave={() => setHovered(null)}
      onClickCapture={handleClickCapture}
    >
      {children}

      {/* Hover outline — one persistent node so it glides between elements */}
      <motion.div
        className="pointer-events-none absolute z-20 rounded-md bg-sky-500/5 ring-2 ring-sky-500/60"
        initial={false}
        animate={
          hovered
            ? { opacity: showHover ? 1 : 0, ...rectOf(hovered) }
            : { opacity: 0 }
        }
        transition={{ type: "spring", stiffness: 600, damping: 40 }}
      />

      {/* Selected outline + label chip */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key={selected.box.id}
            className="pointer-events-none absolute z-30 rounded-md ring-2 ring-sky-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, ...rectOf(selected.box) }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <span className="absolute -top-6 left-0 whitespace-nowrap rounded-md bg-sky-500 px-1.5 py-0.5 text-[11px] font-medium text-white">
              {selected.box.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit flash on changed elements */}
      <AnimatePresence>
        {flashBoxes.map((box) => (
          <motion.div
            key={`flash-${box.id}`}
            className="pointer-events-none absolute z-20 rounded-md ring-2 ring-emerald-500/80"
            style={rectOf(box)}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, times: [0, 0.15, 0.7, 1] }}
          />
        ))}
      </AnimatePresence>

      {/* Anchored command box */}
      <AnimatePresence>
        {selected && (
          <ElementCommandBox
            key={`box-${selected.box.id}`}
            label={selected.box.label}
            placeAbove={placeAbove}
            style={{
              top: placeAbove
                ? selected.box.top - 10
                : selected.box.top + selected.box.height + 10,
              left: selected.commandLeft,
            }}
            onSubmit={(command) =>
              sendEdit(command, {
                elementId: selected.box.id,
                label: selected.box.label,
              })
            }
            onDismiss={() => setSelectedElement(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function rectOf(box: Box) {
  return { top: box.top, left: box.left, width: box.width, height: box.height };
}
