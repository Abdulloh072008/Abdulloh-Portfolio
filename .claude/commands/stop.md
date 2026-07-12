---
description: End the session — summarize what was done, update the roadmap, and write a handoff for the next session.
---

# /stop — end the session and hand off

Wrap up the current session so the next one can resume cleanly. Do this in order:

1. **Update `ROADMAP.md`:**
   - Tick `[ ]` → `[x]` for every checklist item actually completed **and verified** this session (not just written — verified per the phase's own check, e.g. Phase 4 requires the curl output).
   - Update the phase status marker: `⬜` → `🔸` (in progress) or `✅` (only if the owner has reviewed the gate).
   - Update the **Current position** block: Active phase, Blocked on owner, Last session date.

2. **Write a new entry at the TOP of `.claude/sessions/SESSION-LOG.md`** (directly under the `<!-- New entries go directly below this line -->` marker), using today's date:

   ```
   ## Session N — <phase name> (YYYY-MM-DD)

   - **Phase:** <active phase + status>
   - **Done:** <concrete things completed this session>
   - **Verification:** <commands run + results — e.g. curl outputs, build passed, migration applied. "none" if nothing was verifiable.>
   - **Decisions:** <any non-obvious choices made, and why>
   - **Blocked on owner:** <what you need from the owner, or "nothing">
   - **Next step:** <the exact next action for /start to pick up>
   ```
   Increment N from the previous top entry.

3. **Be honest.** If something was started but not finished, or a check failed, say so in Done/Verification — do not tick a box you couldn't verify. A logged problem is cheap; a hidden one is expensive (TZ §0.6).

4. **Do not** start new implementation work during `/stop`. Only record state. Give the owner a 3–5 line spoken summary of the session and confirm the two files are updated.

$ARGUMENTS
