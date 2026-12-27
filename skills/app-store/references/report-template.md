# Final report template

End every run with one message in exactly these sections, in this order. Use a section's empty line rather than leaving it out.

## 1. Findings
What the run found, per storefront, most important first: readiness gaps, languages a storefront indexes that carry no listing, storefronts the app is not on sale in, where the app ranks and who holds the top 10 on its core terms. One line each, with the tool that showed it.
Then a coverage table that accounts for every mapped storefront, one row per language group in ranked order: the language, its storefronts (the probe storefront first), the probe's figure in "up to" downloads a day, and the state — drafted, already good, no reachable gain, unknown, or not reached yet. Split a group into two rows when its storefronts differ in state; give the reason for unknown.
When a past release has a learning log, start with it: its settled answers, its still-open questions, and the share of the Simulator's gain it realized per storefront. Then write "Calibration input:" with the share, storefront and set id this plan applies to its Simulator gains — or "none comparable". Give this line even when nothing is drafted or recorded this run.
Empty: "No findings beyond the live listing."

## 2. Ranked recommendations
Highest expected gain first. For each:
- what to change, and where (storefront, language, field);
- impact as an "up to" range in downloads a day from proven terms, with unproven terms named as not counted, and marked measured or assumed; with a calibration input, also the range it leaves of the Simulator's gain;
- the evidence: Simulator verdict or score, run id; for an app in launch mode the launch score and its verdict, marked as not a download forecast;
- risks and side effects (a new language's copied text and screenshots, where real users see it, App Review).
Never rank by opportunity score alone, and never present an unproven gain as proven.
Empty: "Keep the current listing — no draft beat it."

## 3. Drafts
Per storefront and language: title, subtitle and keyword field (or the store's fields), each with its character count from the checker, its before → after, and its Simulator verdict. For each localized language add its review state — reviewed by a separate agent, checked by the same agent, or not reviewed and why — with what the review changed and why, any must-fix left out, and anything edited after review. Never call any of these a native speaker's or human review.
Empty: "No drafts this run."

## 4. Run log
One line per method step, in order: done, partial (what is missing and how to resume) or skipped (why). Name the run ids, proposal set ids and scan ids, so the next session can pick up. Say where a background job is still running and when to read it.

## 5. Open decisions
Every question left for the user, each answerable with yes, no or a choice: consent for a write, a project or app choice, a trademark, a storefront the app is not on sale in, a language to add. Say what happens on each answer. Never list the suggestion that native speakers read the text: it is not a decision.
Empty: "Nothing waits on you."
