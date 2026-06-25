# Weave — AI website generator (local MVP)

Generate and edit a website by chatting with AI. Fully local; the AI is a deterministic mock designed to be swapped for a real LLM later.

## Run it

```bash
npm install
npm run dev   # http://localhost:3000
```

## The flow

1. **Landing** (`/`) — one-sentence pitch, one CTA.
2. **Onboarding** (`/new`) — paste a website link, Instagram handle, business name, or a short description. The input is classified live and a business type is inferred (e.g. `joes-plumbing.com` → plumbing service).
3. **Editor** (`/editor`) — a generated site preview with two ways to edit:
   - **Chat sidebar**: "make the hero darker", "change the headline to 'Hello'", "make it more playful", "add a gallery", "use a serif font", "dark mode"…
   - **Select mode** (toolbar button or `S`): click any element in the preview and describe the change in the anchored command box. Commands are scoped to that element.

Undo, localStorage persistence (refresh-safe), and `Esc` to back out of selection are all wired up.

## Architecture

- The site is a typed JSON schema (`src/lib/site/types.ts`): `{ meta, theme, sections[] }`, rendered by `SectionRenderer`. Edits are immutable patches.
- Theme is applied via CSS variables (`--site-primary`, `--site-bg`, …) on the preview root, so theme edits are a single object patch.
- Elements are addressed with `data-element-id="<sectionId>"` or `"<sectionId>:<field>"`.
- State lives in one zustand store (`src/lib/store/use-site-store.ts`) with `persist`.

## Swapping in a real LLM

Everything AI flows through one interface — `AIProvider` in `src/lib/ai/provider.ts` — and one export in `src/lib/ai/index.ts`. To go live:

1. Add route handlers `app/api/ai/generate` and `app/api/ai/edit` using `@anthropic-ai/sdk` (structured outputs against the `Site` schema in `src/lib/site/types.ts`; `ANTHROPIC_API_KEY` in `.env.local`).
2. Implement `AIProvider` in `src/lib/ai/anthropic.ts` by fetching those routes; pipe streamed replies through `streamText`.
3. Swap the export in `src/lib/ai/index.ts`. Nothing else changes.
