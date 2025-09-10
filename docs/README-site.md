# Codex CLI — Command Atlas

Minimal, searchable handbook for the OpenAI Codex CLI. Built with Vite + React + TypeScript and MiniSearch for instant client-side search.

## Run locally

1. Install deps: `npm ci`
2. Start dev server: `npm run dev`
3. Build: `npm run build` then `npm run preview`

## Structure (SOLID)

- `src/domain/` – models + ports (interfaces).
- `src/usecases/` – application logic (`SearchEntriesUseCase`).
- `src/services/` – search engine adapter (MiniSearch).
- `src/repositories/` – entries repository (static for now).
- `src/di/` – composition root (dependency injection).
- `src/data/entries.ts` – curated content (commands/flags/modes/examples).
- `src/App.tsx` – thin UI consuming use-cases.
- `src/styles.css` – black/white/grayscale minimal theme.

## Tests (TDD)

- Run all: `npm test` (unit + UI tests)
- UI tests: `npm run test:ui` for watch mode
- Files under `tests/` mirror the above layers.

## Sources

This content summarizes official OpenAI materials:

- Developers site – Codex CLI docs (commands, flags, approval modes)
- GitHub `openai/codex` – usage examples and README
- OpenAI Help Center – basic behaviors and shortcuts

Update `entries.ts` as features evolve.
