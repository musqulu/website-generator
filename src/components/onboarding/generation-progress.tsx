"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { ai } from "@/lib/ai";
// Display-only peek into the mock's inference so the progress feels alive.
import { inferBusinessType } from "@/lib/ai/mock/infer-business";
import { domainKeywords } from "@/lib/ai/mock/classify-input";

const BUSINESS_LABELS: Record<string, string> = {
  plumber: "plumbing service",
  restaurant: "restaurant",
  photographer: "photography studio",
  fitness: "fitness studio",
  salon: "salon",
  cafe: "café",
  lawyer: "law firm",
  startup: "tech product",
  generic: "local business",
};

const STAGE_INTERVAL = 520;

export function GenerationProgress({ input }: { input: string }) {
  const stages = useMemo(() => {
    const c = ai.classifyInput(input);
    const keywords =
      c.kind === "url"
        ? domainKeywords(c.domain)
        : c.kind === "instagram"
          ? domainKeywords(c.handle)
          : input;
    const type = inferBusinessType(keywords);
    const source =
      c.kind === "url"
        ? `Reading ${c.domain}…`
        : c.kind === "instagram"
          ? `Reading @${c.handle}…`
          : "Reading your input…";
    return [
      source,
      `Detected: ${BUSINESS_LABELS[type]}`,
      "Choosing a design direction…",
      "Writing your copy…",
      "Assembling sections…",
    ];
  }, [input]);

  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setStep((s) => Math.min(s + 1, stages.length)),
      STAGE_INTERVAL
    );
    return () => clearInterval(timer);
  }, [stages.length]);

  return (
    <div className="w-full max-w-sm">
      <h1 className="text-2xl font-semibold tracking-tight">
        Generating your website
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        This usually takes a few seconds.
      </p>

      <ul className="mt-8 space-y-3">
        {stages.map((stage, i) => {
          const done = i < step;
          const active = i === step;
          if (!done && !active) return null;
          return (
            <motion.li
              key={stage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-3 text-sm"
            >
              <span className="flex size-5 items-center justify-center">
                {done ? (
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex size-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
                  >
                    <Check className="size-3" />
                  </motion.span>
                ) : (
                  <Loader2 className="size-4 animate-spin text-muted-foreground" />
                )}
              </span>
              <span className={done ? "text-muted-foreground" : ""}>{stage}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
