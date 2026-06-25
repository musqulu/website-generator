"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, AtSign, FileText, Globe, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ai } from "@/lib/ai";

const EXAMPLES = [
  "joes-plumbing.com",
  "@lenscraft.studio",
  "Cozy neighborhood cafe in Austin",
  "A landing page for my AI startup called Northbeam",
];

function hintFor(input: string) {
  const trimmed = input.trim();
  if (trimmed.length < 3) return null;
  const c = ai.classifyInput(trimmed);
  switch (c.kind) {
    case "instagram":
      return {
        icon: AtSign,
        text: `Instagram profile detected — we'll infer your style from @${c.handle}`,
      };
    case "url":
      return {
        icon: Globe,
        text: `Website link detected — we'll pull content and tone from ${c.domain}`,
      };
    case "businessName":
      return {
        icon: Store,
        text: `Sounds like a business name — we'll build around “${c.name}”`,
      };
    case "description":
      return trimmed.length >= 12
        ? { icon: FileText, text: "Got it — we'll design from your description" }
        : null;
  }
}

export function OnboardingForm({ onSubmit }: { onSubmit(input: string): void }) {
  const [value, setValue] = useState("");
  const hint = useMemo(() => hintFor(value), [value]);

  function submit() {
    if (value.trim().length >= 2) onSubmit(value.trim());
  }

  return (
    <div className="w-full max-w-xl">
      <h1 className="text-balance text-3xl font-semibold tracking-tight">
        What are we building?
      </h1>
      <p className="mt-2 text-muted-foreground">
        Paste a link, an Instagram handle, your business name — or just
        describe what you need.
      </p>

      <div className="mt-8">
        <Textarea
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="e.g. joes-plumbing.com, @lenscraft.studio, or “a website for my bakery”…"
          className="min-h-28 resize-none text-base"
        />

        <div className="mt-2 h-6">
          <AnimatePresence mode="wait">
            {hint && (
              <motion.p
                key={hint.text}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <hint.icon className="size-3.5 text-sky-500" />
                {hint.text}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => setValue(example)}
              className="rounded-full border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {example}
            </button>
          ))}
        </div>

        <Button
          size="lg"
          className="mt-8 w-full"
          disabled={value.trim().length < 2}
          onClick={submit}
        >
          Generate my website
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
