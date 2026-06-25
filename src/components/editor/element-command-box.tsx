"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { CornerDownLeft, MousePointerClick } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ElementCommandBoxProps {
  label: string;
  style: React.CSSProperties;
  placeAbove: boolean;
  onSubmit(command: string): void;
  onDismiss(): void;
}

export function ElementCommandBox({
  label,
  style,
  placeAbove,
  onSubmit,
  onDismiss,
}: ElementCommandBoxProps) {
  const [value, setValue] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onDismiss();
    }
    function onMouseDown(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        onDismiss();
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [onDismiss]);

  return (
    <motion.div
      ref={boxRef}
      className="absolute z-40 w-80 rounded-xl border bg-background p-2 shadow-lg"
      style={{ ...style, transform: placeAbove ? "translateY(-100%)" : undefined }}
      initial={{ opacity: 0, scale: 0.96, y: placeAbove ? 4 : -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
    >
      <div className="mb-1.5 flex items-center gap-1.5 px-1 text-xs font-medium text-muted-foreground">
        <MousePointerClick className="size-3" />
        {label}
      </div>
      <form
        className="flex items-center gap-1.5"
        onSubmit={(e) => {
          e.preventDefault();
          if (value.trim()) onSubmit(value.trim());
        }}
      >
        <Input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="What should change here?"
          className="h-8 text-sm"
        />
        <Button type="submit" size="sm" className="h-8 px-2.5" disabled={!value.trim()}>
          <CornerDownLeft className="size-3.5" />
        </Button>
      </form>
    </motion.div>
  );
}
