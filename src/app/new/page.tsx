"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { OnboardingForm } from "@/components/onboarding/onboarding-form";
import { GenerationProgress } from "@/components/onboarding/generation-progress";
import { useSiteStore } from "@/lib/store/use-site-store";

export default function NewPage() {
  const router = useRouter();
  const generate = useSiteStore((s) => s.generate);
  const [input, setInput] = useState<string | null>(null);

  async function handleSubmit(value: string) {
    setInput(value);
    await generate(value);
    router.push("/editor");
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      {input === null && (
        <Link
          href="/"
          className="absolute left-6 top-6 flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
      )}

      <AnimatePresence mode="wait">
        {input === null ? (
          <motion.div
            key="form"
            className="flex w-full justify-center"
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <OnboardingForm onSubmit={handleSubmit} />
          </motion.div>
        ) : (
          <motion.div
            key="progress"
            className="flex w-full justify-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <GenerationProgress input={input} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
