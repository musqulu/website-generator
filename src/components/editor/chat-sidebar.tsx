"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUp, MousePointerClick, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useSiteStore } from "@/lib/store/use-site-store";

const SUGGESTIONS = [
  "Make the hero darker",
  "Make it more playful",
  "Use a serif font",
  "Add a gallery",
];

export function ChatSidebar() {
  const chatMessages = useSiteStore((s) => s.chatMessages);
  const streamingText = useSiteStore((s) => s.streamingText);
  const isEditing = useSiteStore((s) => s.isEditing);
  const sendEdit = useSiteStore((s) => s.sendEdit);

  const [value, setValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chatMessages, streamingText]);

  function submit(command: string) {
    if (!command.trim() || isEditing) return;
    setValue("");
    void sendEdit(command.trim());
  }

  const showSuggestions = chatMessages.length <= 1 && !isEditing;

  return (
    <aside className="flex w-[360px] shrink-0 flex-col border-l bg-background">
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <Sparkles className="size-4 text-muted-foreground" />
        <div>
          <p className="text-sm font-medium leading-none">Editor</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Tell me what to change
          </p>
        </div>
      </div>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col gap-3">
          {chatMessages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                message.role === "user"
                  ? "self-end rounded-br-md bg-primary text-primary-foreground"
                  : "self-start rounded-bl-md bg-muted"
              )}
            >
              {message.elementLabel && (
                <span
                  className={cn(
                    "mb-1 flex items-center gap-1 text-[11px] font-medium",
                    message.role === "user"
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground"
                  )}
                >
                  <MousePointerClick className="size-3" />
                  {message.elementLabel}
                </span>
              )}
              {message.content}
            </motion.div>
          ))}

          {streamingText !== null && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-muted px-3.5 py-2.5 text-sm leading-relaxed"
            >
              {streamingText}
              <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse rounded-full bg-foreground/60 align-middle" />
            </motion.div>
          )}

          {isEditing && streamingText === null && (
            <div className="flex items-center gap-1.5 self-start px-2 py-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="size-1.5 animate-bounce rounded-full bg-muted-foreground/50"
                  style={{ animationDelay: `${i * 120}ms` }}
                />
              ))}
            </div>
          )}

          {showSuggestions && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => submit(suggestion)}
                  className="rounded-full border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <form
        className="flex items-center gap-2 border-t p-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
        }}
      >
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Describe a change…"
          disabled={isEditing}
        />
        <Button
          type="submit"
          size="icon"
          disabled={isEditing || !value.trim()}
          aria-label="Send"
        >
          <ArrowUp className="size-4" />
        </Button>
      </form>
    </aside>
  );
}
