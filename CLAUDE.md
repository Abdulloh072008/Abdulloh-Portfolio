# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

This project is **not yet scaffolded**. Alongside the tracking files (`CLAUDE.md`, `ROADMAP.md`, `.claude/`), the directory holds the two sources of truth for everything that gets built:

| File | Authority over |
|---|---|
| `TZ-portfolio.md` | Architecture, routing, data model, auth, validation, quality floor, build order |
| `preview_v6.html` | Appearance — colours, the three fonts and their roles, spacing, hover states, animation, the 3D scroll sequence |

**Read both in full before writing any code.** If they contradict each other on something that matters, stop and ask the owner — do not pick one and proceed quietly.

**Scaffold directly into this folder (TZ §0.3.1).** Because the folder is not empty, `create-next-app` may refuse and silently create a subfolder instead, leaving the app nested one level too deep. It must not. Confirm this folder is the project root, scaffold in place, and if a subfolder gets created anyway, move its contents up and delete it. `create-next-app` runs `npm install` itself, so afterwards confirm both `node_modules/` and `package-lock.json` exist at the root before moving on.

## What is being built

A single-page personal portfolio (Hero · Skills marquee · About · Journey · Projects · Contact · Footer) that doubles as a Next.js exam project. The stack (fixed by §2 of the TZ):

- **Next.js 15** App Router, **TypeScript**, **Tailwind CSS**, **shadcn/ui**
- **Prisma** → **Neon PostgreSQL** (already provisioned; owner supplies `.env` with `DATABASE_URL`)
- **Zod** validation, **react-hook-form** forms
- **next-intl** (EN/RU), **Three.js** via React Three Fiber + drei, **Framer Motion**, **Lenis** smooth scroll
- Deploy target: **Vercel**

The intended file tree, database schema, and API surface are all specified in `TZ-portfolio.md` §5–§6 — follow them rather than inventing structure.

## Build order (binding)

The TZ (§0.3 / §14) defines a phased build and requires **stopping after each phase so the owner can review**. Do not run ahead through multiple phases. The order is: scaffold → Prisma/DB → the Zod schema → API + auth → i18n → shell & motion → 3D → sections → projects grid + intercepting-route modal → owner CRUD → route states → proxy + polish.

## Non-negotiables (the ways this build is most likely to go wrong)

1. **Don't drift from the design.** `preview_v6.html` is approved and locked. Reproduce its exact colour tokens (§3.1), its three fonts in their assigned roles (§3.2 — Space Grotesk display / Inter body / JetBrains Mono for eyebrows, labels, chips), spacing, hover states, and the 3D "Interface Fragments" scroll sequence. The named failure mode is silent drift toward a generic house style (rounded-2xl cards, slate-900 bg, one blue accent, fade-in on everything). If the output could be dropped onto any other portfolio unnoticed, it has failed.

2. **Auth lives in the API routes, not the UI.** Hiding Add/Edit/Delete buttons is cosmetic. Every `POST`/`PUT`/`DELETE` route must verify the signed httpOnly cookie **server-side** and return `401` without it. Verify by attacking, and show the owner the output — do not report auth "done" from reading code:
   ```bash
   curl -i -X DELETE http://localhost:3000/api/projects/1        # must be 401
   curl -i -X POST   http://localhost:3000/api/projects -d '{}'  # must be 401
   curl -i http://localhost:3000/api/projects                    # must be 200
   ```

3. **Validation is defined once.** A single Zod schema in `lib/validations/project.ts` is the only place project rules exist — consumed by the form (`zodResolver`), the API route (`safeParse`), and the TypeScript types (`z.infer`). If a rule is written twice, that step is not done.

4. **No hardcoded copy.** Every user-facing string lives in `messages/en.json` / `messages/ru.json`, including validation messages, empty states, 404 copy, and toasts. All visible text ships as placeholder for the owner to replace later.

5. **`.env` must be gitignored from the first commit** — it holds the live Neon database password. Confirm it before committing.

6. **`prefers-reduced-motion` fully honoured** — Lenis off, 3D frozen, reveals resolved instantly, counters at final values. The site must be complete and usable with zero motion. 3D is lazy-loaded via `next/dynamic` (`ssr: false`) and must never block first paint.

## Commands

No `package.json` exists yet. Once scaffolded, the expected workflow (per TZ §6.3) is standard Next.js plus Prisma:

```bash
npm run dev                                  # local dev server (reads the live Neon DB)
npm run build && npm start                   # production build
npx prisma migrate dev --name <name>         # apply schema changes to Neon
npx prisma generate                          # regenerate the client
npx prisma studio                            # inspect data
```

Confirm the actual scripts in `package.json` after scaffolding.

## When in doubt

If something in the spec seems wrong, impossible, or contradicts the design: ask the owner. Do not deviate silently (TZ §0.6).
