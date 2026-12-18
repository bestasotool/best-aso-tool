---
name: localize
description: "Choose which countries and languages to localize an app's store listing for, then draft and review them. Use for international ASO, listing translation, new storefronts, or 'which country should we launch in next' on the App Store or Google Play."
---

# Localize a listing

Choose by reachable gain, not country size, and write for local searches rather than translating. Load the `app-store` or `google-play` skill first and follow its storefront coverage and translation review sections. Google Play calls pass `store: "google_play"`.

1. **Map.** Read every storefront with `gato_aso_get_country_scan` and no scan id. Group storefronts by the listing language that reaches them.
2. **Rank.** Probe each group in its largest storefront and order by downloads the app can reach. Keep unknown groups in the list, marked unknown.
3. **Show the ranking.** Ask once about languages the app's own screens lack, with the gain for each. Keep working on the others.
4. **Write.** Build each draft from that storefront's scored searches. Check it with `gato_aso_check_listing`, then save the set with `gato_aso_save_listing_drafts`.
5. **Review.** Each language gets a separate reviewer where the client supports subagents. Otherwise review it yourself in a second pass and say so. Never call either a native speaker's review.
6. **Compare.** Simulate each draft against the live listing. Recommend it only when it wins.

Report the ranking, then each draft with before and after, character counts, verdict and review state. Finish with the languages not reached. Drafts stay in Gato until the person asks to release them.
