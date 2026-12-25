# AGENTS.md

## Architecture & Hyperapp v2 Rules

- Use **Hyperapp v2** exclusively: `app({ init, view, subscriptions, node })`.
- Strictly forbid Hyperapp v1 legacy APIs (`app(state, actions, view, node)`, `oncreate`/`onupdate` lifecycle hooks on VNodes).
- Keep `view`, `actions`, and `subscriptions` pure; place side effects in Effecters (`[state, [effecter, payload]]`) or Subscriptions.
- Build VNodes with `h()` and `text()`. Render `lucide` icons by mapping `IconNode` tuples to `h()` SVG VNodes—never use `innerHTML`.
- Follow the **Thin Routes/Pages + Feature-Based Hybrid** structure:
  - `src/pages/`: thin route views composing feature components.
  - `src/features/<feature>/`: isolated `api/`, `components/`, `schemas/`, `services/`, and `types/`.
  - `src/components/ui/`: reusable, domain-agnostic UI primitives (`Button`, `Input`, `Card`, `Icon`).
  - `src/lib/`: typed HTTP client (`httpClient`) and shared infrastructure.
  - `src/types/`: shared API contracts (`ApiResponse`, `PaginatedResponse`, `ApiErrorPayload`).
  - `src/config/env.ts`: Zod-validated runtime environment variables.

## TypeScript & Styling Rules

- TypeScript strict mode (`strict: true`, `noUncheckedIndexedAccess: true`) with `@/*` path alias (`./src/*`, no deprecated `baseUrl`).
- Avoid `any`, unnecessary type assertions, and non-null assertions.
- Use Tailwind CSS v4 (`@import "tailwindcss";` in `src/index.css`) and `cn()` from `@/utils/cn` for class composition.
- Never create `tailwind.config.js`; keep theme customizations in CSS.
- Validate all external inputs, forms, and API payloads with Zod schemas before state transitions.

## Quality Gates & Git Workflow

- Run `npm run type-check`, `npm run lint`, `npx prettier --check .`, and `npm run build` before finalizing changes.
- Follow **Conventional Commits** (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `test:`) enforced by Commitlint and Husky.
- Keep `.env` untracked and `.env.example` synchronized with required `PORT` and `VITE_*` variables.
- Never hardcode `--port` flags in `package.json`; read `PORT` via `vite.config.ts` and `.env`.
- Keep documentation minimal and avoid leaving stray `.md`, `.log`, or `.txt` files in the repository.
