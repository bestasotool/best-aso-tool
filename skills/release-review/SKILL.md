---
name: release-review
description: "Measure whether a store listing change or app release worked, and record what it taught. Use for 'did the update help', before-and-after questions, ranking or download drops after a release, and scheduled 14, 28 or 56 day follow-ups."
---

# Release review

Load the `app-store` or `google-play` skill first; its rules on numbers apply here.

1. Confirm the app, storefront and release. Default to the latest release.
2. App Store: `gato_aso_get_release_impact`. Google Play: `gato_aso_get_play_release_impact`.
3. Read what was expected: `gato_aso_get_hypotheses` on the App Store; the release's write-up and open questions on Google Play.
4. Look for other causes in the same days: rival moves in `gato_aso_get_rival_report`. Search figures include Apple Ads taps, and this plugin does not read Apple Ads accounts: ask whether the app ran or changed Apple Ads in those days, and if it did, say paid search was not checked.

Report:

- **Answer:** one sentence, with whether the read is preliminary or final and how many days each side covers.
- **What moved:** downloads from search first, then ranks, then traffic, as the tools state them.
- **What else could explain it:** rivals, season, paid search (as the person told you, or "not checked"), or "nothing found".
- **Against the forecast:** expected and measured, when both exist.
- **Next:** keep, revise or wait, and the date of the next read.

Never call a small or preliminary change a win. When a check is due, record the learning with `gato_aso_record_learning` and answer open questions with `gato_aso_update_release_log`. Say what was recorded.
