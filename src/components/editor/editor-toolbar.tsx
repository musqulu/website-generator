"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { MousePointerClick, RotateCcw, Undo2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useSiteStore } from "@/lib/store/use-site-store";

export function EditorToolbar() {
  const router = useRouter();
  const site = useSiteStore((s) => s.site);
  const selectMode = useSiteStore((s) => s.selectMode);
  const setSelectMode = useSiteStore((s) => s.setSelectMode);
  const undo = useSiteStore((s) => s.undo);
  const canUndo = useSiteStore((s) => s.history.length > 0);
  const reset = useSiteStore((s) => s.reset);

  if (!site) return null;

  return (
    <header className="flex h-13 shrink-0 items-center gap-3 border-b bg-background px-4">
      <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
        <span className="flex size-6 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
          W
        </span>
        Weave
      </Link>
      <Separator orientation="vertical" className="h-5!" />
      <div className="flex min-w-0 items-center gap-2">
        <span className="truncate text-sm font-medium">
          {site.meta.businessName}
        </span>
        <Badge variant="secondary" className="capitalize">
          {site.meta.businessType}
        </Badge>
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <TooltipProvider delayDuration={300}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={selectMode ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectMode(!selectMode)}
              >
                <MousePointerClick className="size-4" />
                Select
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              Click any element in the preview to edit it{" "}
              <kbd className="ml-1 rounded bg-muted px-1 text-[10px]">S</kbd>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                disabled={!canUndo}
                onClick={() => {
                  if (undo()) toast.success("Undid the last change");
                }}
              >
                <Undo2 className="size-4" />
                Undo
              </Button>
            </TooltipTrigger>
            <TooltipContent>Revert the last edit</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <Separator orientation="vertical" className="h-5!" />

        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          onClick={() => {
            if (window.confirm("Start over? Your current website will be discarded.")) {
              reset();
              router.push("/new");
            }
          }}
        >
          <RotateCcw className="size-4" />
          Start over
        </Button>
      </div>
    </header>
  );
}
