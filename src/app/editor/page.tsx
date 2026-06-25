"use client";

import Link from "next/link";
import { LayoutTemplate } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSiteStore } from "@/lib/store/use-site-store";
import { EditorShell } from "@/components/editor/editor-shell";

export default function EditorPage() {
  const hasHydrated = useSiteStore((s) => s.hasHydrated);
  const site = useSiteStore((s) => s.site);

  if (!hasHydrated) {
    return (
      <div className="flex h-screen flex-col">
        <div className="flex h-13 items-center gap-3 border-b px-4">
          <Skeleton className="size-6 rounded-md" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="flex min-h-0 flex-1">
          <div className="flex-1 bg-neutral-100/80 p-8">
            <Skeleton className="mx-auto h-full max-w-5xl rounded-xl" />
          </div>
          <div className="w-[360px] border-l p-4">
            <Skeleton className="h-16 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!site) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-muted">
          <LayoutTemplate className="size-6 text-muted-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-semibold">No website yet</h1>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Tell us about your business — or paste a link — and we&apos;ll
            generate your first draft in seconds.
          </p>
        </div>
        <Button asChild>
          <Link href="/new">Create your website</Link>
        </Button>
      </main>
    );
  }

  return <EditorShell />;
}
