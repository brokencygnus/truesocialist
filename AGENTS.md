# Repository Guidelines for Agents

## Question Balance & Stats Maintenance

Whenever you add, edit, or remove questions in `src/data/questions/*` or tendencies in `src/data/tendencies.js`, **always** run:

```bash
npm run stats:update
npm test
```

`npm run stats:update` automatically refreshes:
- The running-stats comment blocks in every question file (`src/data/questions/*.js`)
- The overall per-tendency question balance block (number of Qs, average score, range, avg %, status) in `src/data/tendencies.js`
- The full audit table in `src/data/questions/STATS.md`

## Scoring Design

- **General round (`group === 'general'`):** `allowNegatives: true` in `src/engine/scoring.js`. Negative deltas reduce scores and count toward `minPossible`, establishing the baseline ranking that stays fixed ("fossilized") when the user advances to tendency-specific questions.
- **Refinement stages (`pre-group` and `group`):** `allowNegatives: false` in `src/engine/scoring.js`. Keep scoring positive-only (ignore negative deltas) so answering targeted questions never pushes a more specific tendency down below outsiders the user aligned with less in the general round.

## Validation Rules

- Every tendency in `src/data/tendencies.js` must belong to a valid group in `TENDENCY_GROUPS` and have unique `id`, `name`, `summary`, and `theorists`.
- Every tendency must be reachable as `#1` when choosing its highest-delta option on all questions (`tests/validate.mjs` enforces this).
- Umbrella/general tendencies may define `fallbackFor` (an array of child tendency IDs) as **authoring metadata only** to guide question writing so split profiles naturally share direct option deltas with the parent tendency. Do **not** read `fallbackFor` inside runtime scoring code (`src/engine/scoring.js`).
- Keep `tests/validate.mjs` tendency count assertions updated whenever tendencies are added or removed.

## Question Writing

- Do not name tendencies themselves in question prompts or answer labels. Describe the concrete political position, method, or practice instead.

## Changelog Formatting

Keep entries in `CHANGELOG.md` in plain, user-facing prose matching existing sections:
- Use `## YYYY-MM-DD — Short Title` headings.
- Write concise top-level bullets starting with a bold lead-in (`- **Action summary** ...`). Keep each bullet short (one sentence, no per-question breakdowns) since multiple commits are often batched into the next push.
- Avoid internal question IDs, option indices, tendency IDs, and file paths in backticks. Use readable tendency and topic names instead.

## Anti-Slop Filter

Filter every agent action that writes prose, UI copy, docs, comments, or frontend code through [ANTI_SLOP.md](ANTI_SLOP.md) before finishing.

## Pushing to GitHub

On Windows, git's `manager-core` credential helper can stall in non-interactive shells. Push using the `gh.cmd` shim as the inline credential helper instead (do not overwrite global git config):

```powershell
git -c "credential.helper=" -c "credential.helper=!C:/Users/Azmy/.gemini/antigravity/bin/gh.cmd auth git-credential" push origin main
```

Run the same `-c` flags with `fetch` if you need to inspect or rebase against `origin/main`.
