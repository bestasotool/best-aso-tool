---
name: audit
description: "Audit an app's live App Store or Google Play listing and rank the fixes by downloads they could bring. Use for an ASO audit, a listing review, a health check, or 'why isn't my app getting found' questions. Read-only: it never proposes or sends a store change."
---

# Listing audit

A short diagnosis of the live listing. Load the `app-store` or `google-play` skill first; its rules on numbers, asking and tool output apply here. Google Play calls pass `store: "google_play"`.

1. **Scope.** Confirm the app. Take the storefronts named; otherwise the ones already tracked, up to three, and say so.
2. **Live listing.** `gato_aso_get_listing` per storefront, then its checker findings. Note languages the storefront indexes that have no listing.
3. **Where it ranks.** `gato_aso_get_keyword_list` for the app and storefront.
4. **Who it faces.** `gato_aso_get_top_apps` for the three terms that matter most.
5. **Score.** One live run of `gato_aso_simulate_listing` per storefront, read with `gato_aso_get_simulation`.

Report, at most one screen:

- **Verdict:** one sentence.
- **Fixes, largest gain first:** the field and language, what is wrong, the evidence, and the "up to" downloads a day. Say "unknown" where no figure exists.
- **Already good:** what not to touch, especially terms where the app is #1.
- **Not checked:** what was missing and how to fill it.

Stop there. If they want the fixes written, continue with the store skill from its drafts step.
