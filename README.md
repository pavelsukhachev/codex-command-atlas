# Codex CLI — Command Atlas

A minimalist, high‑contrast, searchable handbook of OpenAI Codex CLI commands, modes, shortcuts, and examples. Built with Vite + React + TypeScript, designed for clarity and speed.

## Quick start
- Install deps: `npm install`
- Dev server: `npm run dev` → http://localhost:5173
- Build: `npm run build`
- Preview: `npm run preview` → http://localhost:4173

## Tests
- Unit/UI: `npm test`, `npm run test:ui`
- E2E (Playwright):
  - `npx playwright install`
  - `npm run test:e2e`

## Architecture
- SOLID structure with dependency inversion (see `docs/ARCHITECTURE.md`).
- Domain/use-cases/services/repositories/DI layers keep UI thin and testable.

## Deployment
- GitHub Pages workflow included (see `docs/DEPLOY.md`).
- Vite `base` is controlled via `VITE_BASE` env (set by workflow).

Live site: https://pavelsukhachev.github.io/codex-command-atlas/

## Configuration
- No runtime secrets. Optional `VITE_BASE` only. See `docs/CONFIG.md`.

## Credits
- Designed and developed by [Pavel Sukhachev](https://github.com/pavelsukhachev).

## License
MIT © Pavel Sukhachev
