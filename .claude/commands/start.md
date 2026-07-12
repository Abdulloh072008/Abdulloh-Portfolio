---
description: Resume the portfolio build — read the roadmap + last session handoff, report where we are, continue the current phase.
---

# /start — resume the build

You are resuming work on the Next.js portfolio defined by `TZ-portfolio.md` (architecture/data/auth) and `preview_v6.html` (appearance). Both are binding sources of truth.

Do this in order:

1. **Read context, in full:**
   - `ROADMAP.md` — find the **Active phase** under "Current position" and that phase's checklist.
   - The **top entry** of `.claude/sessions/SESSION-LOG.md` — the last session's handoff (decisions, blockers, exact next step).
   - If either is missing, say so and stop.
   - Skim `TZ-portfolio.md` for the active phase's section, and — for any phase touching appearance (6–12) — the relevant part of `preview_v6.html`. Never guess design values; read them.

2. **Report to the owner (brief):**
   - Which phase is active and its ✅/🔸/⬜ item breakdown.
   - Anything the roadmap lists as **blocked on owner** — surface it before doing work.
   - The single next step you're about to take.

3. **If blocked on the owner** (e.g. Phase 2 needs `.env` with `DATABASE_URL`, or a phase gate awaits review): ask for exactly what's needed and stop. Do not work around a missing input.

4. **Otherwise, resume the active phase** and work through *only that phase's* checklist. **Do not start the next phase** — each phase ends at an owner review gate (TZ §0.3). When the phase's items are done and verified, tell the owner it's ready for review and suggest running `/stop`.

Guardrails (from CLAUDE.md — do not violate):
- Don't drift from `preview_v6.html`: exact colour tokens, the three fonts in their roles, no generic house style.
- Auth is verified by attacking (curl → 401), never by reading code.
- Validation lives once, in `lib/validations/project.ts`.
- No hardcoded copy — every string in `messages/en.json` / `ru.json`.
- `.env` gitignored before the first commit.
- `prefers-reduced-motion` fully honoured; 3D lazy-loaded, never blocks first paint.

$ARGUMENTS
