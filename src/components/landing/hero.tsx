"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

export function LandingHero() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="flex max-w-2xl flex-col items-center text-center">
        <motion.div {...fadeUp} transition={{ duration: 0.4 }}>
          <Badge variant="secondary" className="mb-6">
            Local demo · AI is mocked
          </Badge>
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl"
        >
          Generate and edit a website by chatting with AI.
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.4, delay: 0.16 }}
          className="mt-5 max-w-lg text-pretty text-muted-foreground"
        >
          Describe your business — or paste a link — and shape a polished site
          with plain-language commands. No drag, no drop, no fuss.
        </motion.p>

        <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.24 }}>
          <Button asChild size="lg" className="mt-8">
            <Link href="/new">
              Create your website
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </motion.div>

        {/* Abstract preview hint */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="mt-16 grid w-full max-w-md grid-cols-3 gap-3 opacity-80"
        >
          {[210, 265, 20].map((hue) => (
            <div
              key={hue}
              className="overflow-hidden rounded-xl border bg-card shadow-sm"
            >
              <div
                className="h-14"
                style={{
                  background: `linear-gradient(135deg, hsl(${hue} 60% 60%), hsl(${hue + 30} 55% 45%))`,
                }}
              />
              <div className="space-y-1.5 p-3">
                <div className="h-1.5 w-3/4 rounded-full bg-muted" />
                <div className="h-1.5 w-1/2 rounded-full bg-muted" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
