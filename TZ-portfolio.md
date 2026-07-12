# Technical Specification (TZ)
## Personal Portfolio — Next.js Exam Project

**Version:** 1.0 (final — approved for build)
**Date:** July 2026
**Design reference:** `preview_v6.html` — **binding**, see §3

---

## 0. Instructions to the implementing agent

**Read this document and `preview_v6.html` in full before writing any code.**

### 0.1 The two sources of truth

| File | Authority over |
|---|---|
| **This TZ** | Architecture, routing, data, auth, validation, quality floor |
| **`preview_v6.html`** | Appearance — colour, typography, spacing, motion, 3D |

If they contradict each other on something that matters, **stop and ask the owner.** Do not pick one and proceed quietly.

### 0.2 The design is approved and locked

`preview_v6.html` is not a suggestion or a starting point. It is the **approved design**. Open it, read it properly, and reproduce it exactly: the same colours, the same three fonts in their assigned roles, the same spacing, the same hover states, the same animations, the same 3D scroll sequence.

**Do not redesign it. Do not "improve" it. Do not substitute your own aesthetic.**

The failure mode to guard against is silent drift toward a generic house style — `rounded-2xl` cards, a `slate-900` background, one blue accent, default Tailwind typography, a fade-in on everything. Each substitution looks reasonable on its own; the sum is a completely different, forgettable site.

> **The test:** if your output could be dropped onto any other portfolio without anyone noticing, you have failed this brief.

### 0.3 Build order

Work through these in order. **Stop after each phase so the owner can check it.**

1. **Scaffold** — Next.js 15 (TypeScript, App Router) + Tailwind + shadcn/ui **directly in this folder**. This is the step most likely to be done wrong — see 0.3.1 below. Map the §3.1 colour tokens and the three §3.2 fonts. **Read `.gitignore` and confirm `.env` is listed.**

### 0.3.1 Scaffolding correctly

`npx create-next-app` sometimes refuses to write into a folder that already contains files (this project already has this TZ, the design HTML, and possibly `CLAUDE.md` / `.claude/` in it) and silently creates a **subfolder** instead — leaving the real project nested one level too deep (e.g. `project/tmpscaffold/app/` instead of `project/app/`).

**This must not happen.** Before scaffolding:
- Confirm the current folder is the project root — the one containing this TZ file.
- Scaffold **directly into it**, using whatever flag or interactive answer keeps everything at this level. Do not accept a prompt that would create a new subdirectory for the app.
- If the tool still creates a subfolder despite this, **move its entire contents up to the project root and delete the empty subfolder** before continuing. Do not leave the project nested.

`create-next-app` also runs `npm install` as part of the same command — this is not a separate step. **After scaffolding, confirm both `node_modules/` and `package-lock.json` exist** at the project root. If either is missing, the install did not complete; do not proceed to Phase 2 until it has.
2. **Database** — Prisma + the §6.2 schema. The owner will supply `.env` with the Neon `DATABASE_URL` at this point. Run the migration. Seed 2–3 placeholder projects.
3. **Validation** — the single Zod schema in `lib/validations/project.ts` (§8). It must be the **only** place project validation rules exist — consumed by the form, the API route, and the TypeScript types. If a rule is written twice, this step is not done.
4. **API + auth** (§9) — see 0.4 below. **This is the step most likely to be done wrong.**
5. **i18n** — next-intl, EN/RU. Every user-facing string in `messages/en.json` / `messages/ru.json`. No hardcoded copy in components.
6. **Shell & motion** — Lenis smooth scroll, nav, scroll reveals. `prefers-reduced-motion` fully honoured.
7. **3D** — hero scene + mini cube, lazy-loaded via `next/dynamic` with `ssr: false`.
8. **Sections** — hero, marquee, About, Journey (sticky portrait column + timeline), Contact form, footer.
9. **Projects** — grid reading from the database + the intercepting-route modal (`@modal` + `default.tsx`).
10. **Owner CRUD** — the dialog + delete confirmation.
11. **Route states** — `loading.tsx`, `error.tsx`, `not-found.tsx`.
12. **Proxy + polish** — the rewrite, then 360px responsive, focus rings, Lighthouse ≥ 90.

### 0.4 Auth: verify by attacking, not by reading

Every `POST` / `PUT` / `DELETE` route must verify the auth cookie **server-side** and return `401` without it.

**Hiding the Add/Edit/Delete buttons is not security — it is a costume.** A visitor never has to touch the UI:

```bash
curl -X DELETE https://the-site.com/api/projects/1
```

If that succeeds, every project is deletable by anyone who can guess a URL, no matter how well-hidden the button was. **The API route is the door.**

Do not report auth as "done" because the code looks right. **Run these and show the owner the output:**

```bash
curl -i -X DELETE http://localhost:3000/api/projects/1        # must be 401
curl -i -X POST   http://localhost:3000/api/projects -d '{}'  # must be 401
curl -i http://localhost:3000/api/projects                    # must be 200
```

If DELETE actually deletes while logged out, **the build is broken.** Fix it before anything else.

### 0.5 Copy

All visible text ships as **placeholder** — the owner replaces it afterwards. Keep every string in the i18n catalogues so replacing it is a single-file edit.

### 0.6 When in doubt

If something here seems wrong, impossible, or contradicts the design: **ask the owner.** Do not deviate quietly. A logged disagreement is cheap; a silent one is expensive.

---

## 1. Requirements Coverage

| # | Exam requirement | Implementation |
|---|---|---|
| 1 | Portfolio site | One-page scroll site: Hero · About · Journey · Projects · Contact |
| 2 | `loading` | `loading.tsx` on every data-fetching route |
| 3 | `error` | `error.tsx` error boundaries with `reset()` |
| 4 | `not-found` | `not-found.tsx` — global + per-project |
| 5 | `default` | `default.tsx` in the `@modal` parallel-route slot |
| 6 | Proxy | `next.config.ts` rewrites |
| 7 | Translate | `next-intl`, EN / RU locale routing |
| 8 | CRUD + database | Projects CRUD → Prisma → Neon PostgreSQL |
| 9 | Centralised validation | **One** Zod schema, reused on client + server + types |

---

## 2. Stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 15** (App Router) |
| Language | **TypeScript** (required — Zod type inference is the point of §8) |
| Styling | **Tailwind CSS** |
| Components | **shadcn/ui** — `dialog`, `form`, `input`, `textarea`, `select`, `button`, `badge`, `skeleton`, `sonner`, `alert-dialog` |
| 3D | **Three.js** via **React Three Fiber** + `@react-three/drei` |
| Motion | **Framer Motion** |
| Smooth scroll | **Lenis** (`lenis`) |
| Forms | **react-hook-form** |
| Validation | **Zod** + `@hookform/resolvers/zod` |
| ORM | **Prisma** |
| Database | **Neon PostgreSQL** (free tier) — ✅ already created |
| i18n | **next-intl** |
| Deploy | **Vercel** |

---

## 3. Design — BINDING

**Source of truth: `preview_v6.html`.** The production build must be visually indistinguishable from it.

### 3.1 Colour tokens (exact)
```css
--void:    #0A0B0F   /* page background        */
--surface: #14161C   /* cards, panels, dialogs */
--raised:  #1B1E26   /* hover / elevated       */
--border:  #262A35   /* dividers, outlines     */
--indigo:  #7C9CFF   /* primary accent         */
--mint:    #4FE3C1   /* status: finished       */
--amber:   #F2A65A   /* status: half-done      */
--violet:  #B98CFF   /* journey phase 4        */
--rose:    #FF8FA3   /* journey phase 5        */
--text:    #EDEEF3
--muted:   #868C9C
--err:     #FF7A7A
```
Register these as CSS variables and map them into `tailwind.config.ts` so they're usable as Tailwind utilities.

### 3.2 Typography (exact)
| Role | Face | Used for |
|---|---|---|
| Display | **Space Grotesk** | h1, h2, h3, card titles, stat numbers |
| Body | **Inter** | paragraphs, form inputs, UI copy |
| Mono | **JetBrains Mono** | eyebrows, section numbers, chips, pills, nav, labels, timeline months |

Load with `next/font/google`. No CLS, no render-blocking.

### 3.3 Signature element — "Interface Fragments"

A fixed WebGL layer behind the whole page: **12 translucent panels**, edge-lit, cycling the 5 accent colours. Scroll drives a three-act sequence:

| Scroll | Behaviour |
|---|---|
| **0%** | Panels scattered in 3D, drifting on sine waves, tilting toward the cursor |
| **0 → 32%** | They **assemble into an ordered 4×3 grid** — rotations straighten, positions snap |
| **42 → 100%** | The assembled grid recedes into depth and fades out |

**Rationale:** the subject is a frontend developer. The scroll depicts scattered fragments becoming a structured interface — the job itself, animated. Chosen deliberately over the two defaults (floating abstract blob; cursor-reactive particle field), which would look identical on anyone's portfolio.

Lazy-load via `next/dynamic` with `ssr: false`. It must never block first paint.

### 3.4 Interaction inventory
| Element | Behaviour |
|---|---|
| Hero headline | Word-by-word mask reveal, 70ms stagger |
| Cursor | Soft indigo radial glow follows the pointer (desktop only). **Standard `pointer` cursor on all links/buttons** |
| Scroll | **Lenis** — weighted and eased, not native jump-scroll |
| Section entry | Fade + 30px rise, `cubic-bezier(.16,1,.3,1)`, children staggered 70ms |
| Project cards | 3D tilt toward the cursor + a spotlight gradient tracking the pointer across the card |
| Stats | Count up from zero on enter |
| Nav | Shrinks on scroll; active section's link auto-underlines |
| Skills marquee | Infinite horizontal scroll, `//` separators cycling the 5 accents |
| Mini cube | Rotating wireframe cube beside the SCROLL cue |
| Project detail | Springs open as a **modal** — no page navigation |

### 3.5 Motion rules
- Motion must **orient**, never decorate.
- `prefers-reduced-motion` is honoured **completely**: Lenis off, 3D frozen, reveals resolved instantly, counters show final values. The site must be fully usable and complete with zero motion.

---

## 4. Page Structure (single page)

```
NAV (fixed, blurred)          About · Journey · Projects · Contact    EN/RU
─────────────────────────────────────────────────────────────────────
HERO            #top       eyebrow · h1 · bio · [View projects] [Get in touch]
                           ↳ 3D fragments behind · mini cube + SCROLL cue
─────────────────────────────────────────────────────────────────────
SKILLS MARQUEE             infinite scroll, multicoloured
─────────────────────────────────────────────────────────────────────
01 ABOUT        #about     two-column: prose + 3 coloured stats
─────────────────────────────────────────────────────────────────────
02 JOURNEY      #journey   two columns:
                           LEFT (sticky) — heading · portrait · "Currently learning" card
                           RIGHT — 9-month timeline, 5 phases, gradient rail,
                                   one colour per phase
─────────────────────────────────────────────────────────────────────
03 PROJECTS     #projects  [+ Add project] ← owner only
                           card grid ← FROM DATABASE
─────────────────────────────────────────────────────────────────────
04 CONTACT      #contact   two-column: links + message form
─────────────────────────────────────────────────────────────────────
FOOTER
```

**Navigation never leaves the page.** All nav links, "View projects" and "Get in touch" smooth-scroll to anchors via Lenis. No external links open except explicit `Live site ↗` / `GitHub ↗` buttons inside the project modal (`target="_blank" rel="noopener"`).

**No images or video in project cards.** Cards are typographic — status pill, tech chips, and description carry the weight. (Owner decision; keeps the site fast, avoids placeholder-image filler.)

**One image in the whole site: the portrait.** In the Journey section's sticky left column.
- `next/image`, served from `/public/me.jpg`, `4/5` aspect ratio, 16px radius, 1px `--border`
- Resting state: greyscale, slightly dimmed, with an indigo→mint gradient wash over it (`mix-blend-mode: screen`)
- Hover: colour returns, scale to 1.03, border goes indigo, the wash recedes
- **Graceful fallback:** if no image is present, the frame shows the owner's initials in mono instead. The section must never render a broken image or an empty box.
- `alt` text is required and must name the person, not say "portrait of a man".

---

## 5. Routing Architecture

### 5.1 Project detail — Intercepting + Parallel Routes ⭐

"View project" must not feel like leaving the page.

| Entry path | Result |
|---|---|
| Click a card | Opens as a **modal**; URL becomes `/en/projects/3`; page behind stays put |
| Direct URL / refresh / shared link | Renders as a **full standalone page** (deep-linkable, SEO-valid) |
| Escape / backdrop click | Modal closes, URL restores, scroll position preserved |

**Why this matters:** `default.tsx` exists *specifically* to fill a parallel-route slot when the URL doesn't match it. The `@modal` slot isn't padding to tick a box — it's the natural way to build the one-page feel, which makes `default.tsx` genuinely load-bearing rather than a decorative file.

### 5.2 File tree

```
portfolio/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx                 # fonts, Lenis, nav, footer, {children} + {modal}
│   │   ├── page.tsx                   # Hero · About · Journey · Projects · Contact
│   │   ├── loading.tsx                ✅ REQUIREMENT
│   │   ├── error.tsx                  ✅ REQUIREMENT
│   │   ├── not-found.tsx              ✅ REQUIREMENT
│   │   ├── @modal/
│   │   │   ├── default.tsx            ✅ REQUIREMENT — returns null when inactive
│   │   │   └── (.)projects/[id]/page.tsx   # intercepted → shadcn Dialog
│   │   ├── projects/[id]/
│   │   │   ├── page.tsx               # direct visit → full page
│   │   │   ├── loading.tsx            # Skeleton
│   │   │   └── not-found.tsx          # invalid id
│   │   └── admin/
│   │       ├── page.tsx               # login gate + owner controls
│   │       └── loading.tsx
│   └── api/
│       ├── projects/
│       │   ├── route.ts               # GET (public) · POST (owner)
│       │   └── [id]/route.ts          # GET (public) · PUT · DELETE (owner)
│       ├── auth/route.ts              # POST login · DELETE logout
│       └── contact/route.ts           # POST message
├── components/
│   ├── ui/                            # shadcn/ui
│   ├── hero-scene.tsx                 # R3F Interface Fragments (dynamic, ssr:false)
│   ├── mini-cube.tsx
│   ├── smooth-scroll.tsx              # Lenis provider
│   ├── nav.tsx
│   ├── skills-marquee.tsx
│   ├── journey-timeline.tsx
│   ├── project-card.tsx               # tilt + spotlight
│   ├── project-grid.tsx
│   ├── project-dialog.tsx             # ⭐ owner-only CRUD form (§7)
│   ├── delete-dialog.tsx              # AlertDialog confirm
│   ├── contact-form.tsx
│   └── reveal.tsx                     # scroll-reveal wrapper
├── lib/
│   ├── prisma.ts                      # singleton client
│   ├── auth.ts                        # cookie sign / verify
│   └── validations/
│       ├── project.ts                 # ⭐ THE centralised schema
│       └── contact.ts
├── messages/
│   ├── en.json
│   └── ru.json
├── prisma/schema.prisma
├── i18n.ts
├── middleware.ts                      # locale routing + /admin guard
├── next.config.ts                     # proxy rewrites
├── .env                               # ⛔ MUST be gitignored
└── .gitignore
```

---

## 6. Database

### 6.1 Where it lives
**Not in the project folder.** Hosted on **Neon** (AWS US East 1). The repo contains only:
- `prisma/schema.prisma` — the *blueprint*
- `.env` → `DATABASE_URL` — the *address + password*

Local `npm run dev` and the deployed Vercel site read/write the **same** Neon database.

### 6.2 Schema
```prisma
generator client { provider = "prisma-client-js" }
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Project {
  id          Int      @id @default(autoincrement())
  title       String
  description String                       // card text
  longDesc    String?                      // modal text
  status      Status   @default(IN_PROGRESS)
  techStack   String[]
  liveUrl     String?
  repoUrl     String?
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Message {
  id        Int      @id @default(autoincrement())
  name      String
  email     String
  body      String
  createdAt DateTime @default(now())
}

enum Status {
  FINISHED
  IN_PROGRESS
  HALF_DONE
}
```

Status → UI mapping (must match the preview):
| Enum | Label | Colour |
|---|---|---|
| `FINISHED` | Finished | `--mint` |
| `IN_PROGRESS` | In progress | `--indigo` |
| `HALF_DONE` | Half-done | `--amber` |

### 6.3 Setup (inside the existing Next.js project — **no separate folder**)
```bash
npm install prisma @prisma/client
npm install react-hook-form zod @hookform/resolvers
npx prisma init
# → put the Neon string in .env as DATABASE_URL="..."
# → CONFIRM .env is in .gitignore BEFORE the first commit
npx prisma migrate dev --name init      # creates the tables in Neon
npx prisma generate
```

> ⚠️ **`.env` must be in `.gitignore` from the very first commit.** It holds the live database password. If it is ever pushed to GitHub, reset the password in the Neon dashboard immediately.

---

## 7. CRUD — Owner-Only Dialog ⭐

**The form is a `shadcn/ui` Dialog. It is never visible to the public.**

| Trigger | Visible to | Opens |
|---|---|---|
| `[+ Add project]` button in the Projects section header | **Owner only** | Dialog, empty form |
| `Edit` on a card (appears on hover) | **Owner only** | Same Dialog, pre-filled |
| `Delete` on a card (appears on hover) | **Owner only** | `AlertDialog` — "Delete *Project name*? This can't be undone." |

**Public visitors see none of these controls** — no Add button, no Edit/Delete on hover. The grid is read-only. Hiding controls is a UI concern, not a security one — see §8.

### Dialog spec
- shadcn `Dialog`, styled to match the preview's modal (`--surface`, 1px `--border`, 18px radius, backdrop blur, spring-in)
- Built with shadcn `Form` + **react-hook-form** + `zodResolver`
- Fields: `title` · `status` (Select) · `description` (Textarea) · `longDesc` (Textarea) · `techStack` (comma-separated → array) · `liveUrl` · `repoUrl`
- Inline field errors, live, from the Zod schema
- Submit disabled while pending; spinner in the button
- **Sonner toast** on success/failure: "Project added" / "Project updated" / "Project deleted"
- On success: close dialog, `router.refresh()` so the grid re-reads from the database
- Escape and backdrop close; unsaved-changes are simply discarded

---

## 8. Centralised Validation ("joi" requirement)

**One file. One schema. Three consumers.**

`lib/validations/project.ts`:
```ts
import { z } from "zod";

export const projectSchema = z.object({
  title:       z.string().min(2, "Title is too short").max(80),
  description: z.string().min(10, "Add at least a sentence").max(300),
  longDesc:    z.string().max(2000).optional(),
  status:      z.enum(["FINISHED", "IN_PROGRESS", "HALF_DONE"]),
  techStack:   z.array(z.string().min(1)).min(1, "Add at least one technology"),
  liveUrl:     z.string().url("Must be a valid URL").optional().or(z.literal("")),
  repoUrl:     z.string().url("Must be a valid URL").optional().or(z.literal("")),
  order:       z.coerce.number().int().min(0).default(0),
});

export const updateProjectSchema = projectSchema.partial();
export type ProjectInput = z.infer<typeof projectSchema>;
```

Consumed by:
1. **The dialog form** — `useForm({ resolver: zodResolver(projectSchema) })` → instant inline errors
2. **The API route** — `projectSchema.safeParse(body)` → 400 before anything reaches Prisma
3. **TypeScript** — `ProjectInput` inferred from the same schema, so form, API and DB cannot drift apart

**This is the entire point of the requirement: validation is defined once, not duplicated.**

```
Dialog (react-hook-form)
  → Zod validates on the client   (fast UX feedback)
  → POST /api/projects
  → Zod validates again on the server   (never trust the client)
  → Prisma
  → Neon PostgreSQL
```

---

## 9. Authorisation — Owner-Only Writes

**Requirement: only the owner may create, edit or delete. The public may only read.**

### Approach: password → signed httpOnly cookie (no full auth system)

1. `.env` holds `ADMIN_PASSWORD` and `AUTH_SECRET` — never committed
2. `/[locale]/admin` renders a password field when unauthenticated
3. `POST /api/auth` compares the password and, on success, sets a **signed, httpOnly, secure, sameSite=lax** cookie
4. `middleware.ts` blocks `/[locale]/admin` without a valid cookie
5. **Every write route independently re-verifies the cookie server-side** and returns `401` otherwise
6. The page passes an `isOwner` boolean down so Add / Edit / Delete controls render only for the owner

> ### ⚠️ Non-negotiable
> **Hiding the buttons is not security.** A visitor can `curl -X DELETE /api/projects/1` and never touch the UI. The **API routes themselves must check authorisation** — step 5 is what actually protects the data. Step 6 is only cosmetic.

| Route | Method | Public? |
|---|---|---|
| `/api/projects` | GET | ✅ |
| `/api/projects` | POST | 🔒 Owner |
| `/api/projects/[id]` | GET | ✅ |
| `/api/projects/[id]` | PUT | 🔒 Owner |
| `/api/projects/[id]` | DELETE | 🔒 Owner |
| `/api/contact` | POST | ✅ (rate-limited) |

---

## 10. Internationalisation (EN / RU)

- `next-intl`, locale segment: `/en/…`, `/ru/…`
- `middleware.ts` redirects `/` → `/en`
- **Every UI string** lives in `messages/en.json` / `messages/ru.json` — nav, headings, buttons, status labels, form labels, validation messages, empty states, 404 copy, toasts. **Zero hardcoded copy in components.**
- Language toggle in the nav swaps locale and preserves scroll position
- Project *content* (titles, descriptions) is stored in the DB in a single language; the *chrome* around it is fully translated
- Zod error messages are keyed through the message catalogue so validation errors translate too

---

## 11. Proxy

`next.config.ts` rewrites — the browser sees a same-origin path; Next.js forwards the request server-side:

```ts
async rewrites() {
  return [
    { source: "/api/proxy/:path*", destination: "https://<upstream>/:path*" },
  ];
}
```
Purpose: hide the upstream origin, sidestep CORS on the client, keep keys server-side.

---

## 12. Route States

| File | Fires when | Content |
|---|---|---|
| `loading.tsx` | Route data is fetching | shadcn `Skeleton` cards **matching the real grid layout** — not a generic spinner |
| `error.tsx` | Route threw | "Something broke on our end." + a `reset()` retry button. Errors state what happened; they do not apologise and are never vague |
| `not-found.tsx` | 404 / `notFound()` | Styled 404 in the site's own visual language + a route home |
| `default.tsx` | `@modal` slot unmatched | `return null` |

---

## 13. Quality Floor (non-negotiable)

- Responsive to **360px**
- Visible keyboard focus rings on every interactive element; dialogs trap focus and restore it on close
- `prefers-reduced-motion` fully honoured (§3.5)
- Semantic landmarks (`nav`, `main`, `footer`), correct heading order, no skipped levels
- Lighthouse ≥ 90 Performance **and** Accessibility
- 3D lazy-loaded, never blocking first paint
- No layout shift on font load
- All form inputs have real `<label>`s, not placeholders-as-labels

---

## 14. Build Order

| # | Milestone | Status |
|---|---|---|
| 1 | Neon PostgreSQL created | ✅ Done |
| 2 | Design approved (`preview_v6.html`) | ✅ Done |
| 3 | Next.js + TS + Tailwind + shadcn/ui scaffolded | ⬜ |
| 4 | Prisma installed · schema migrated · `.env` gitignored | ⬜ |
| 5 | Centralised Zod schema | ⬜ |
| 6 | API routes + auth guard on all writes | ⬜ |
| 7 | i18n routing + EN/RU catalogues | ⬜ |
| 8 | Lenis + scroll reveals | ⬜ |
| 9 | 3D hero (Interface Fragments) + mini cube | ⬜ |
| 10 | Journey timeline · marquee · About · Contact form | ⬜ |
| 11 | Project grid (reads DB) + intercepting-route modal | ⬜ |
| 12 | Owner-only CRUD Dialog + delete confirm | ⬜ |
| 13 | loading · error · not-found · default | ⬜ |
| 14 | Proxy rewrite | ⬜ |
| 15 | **Owner replaces placeholder text with real content** | ⬜ |
| 16 | Deploy to Vercel (env vars set in dashboard) | ⬜ |

---

## 15. Content — supplied after the build

The build ships with placeholder copy. The owner then replaces, via `messages/en.json` + `messages/ru.json` and the admin dialog:

- [ ] Name · title · hero bio
- [ ] About prose
- [ ] Journey: 5 phases × (month range · heading · description · tags) — 9 months of real learning
- [ ] Stats (real numbers only — an inflated portfolio is worse than a quiet one; if a number is small, cut the block)
- [ ] Skills marquee list
- [ ] Projects (via the admin dialog → straight into PostgreSQL): title · description · long description · status · tech stack · live URL · repo URL
- [ ] Contact: email · GitHub · Telegram · LinkedIn
- [ ] RU translations
