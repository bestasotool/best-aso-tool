---
name: competitor-gaps
description: "Find searches competing apps win that this app could realistically win too. Use for competitor keyword analysis, keyword gaps, 'what does this rival rank for', or comparing an app with rivals on the App Store or Google Play."
---

# Competitor gaps

The useful answer is not every keyword a rival has, but the few this app can win. Load the `app-store` or `google-play` skill first; its rules apply here. Google Play calls pass `store: "google_play"`.

1. Confirm the app, the storefront and the rivals. With none named, pick from the top 10 on the app's core terms with `gato_aso_get_top_apps` and say why each one is a rival.
2. Read `gato_aso_get_rival_report`. Follow missing rivals with `gato_aso_update_rivals`, following the store skill on when to ask.
3. Collect terms: `gato_aso_suggest_rival_keywords`, plus phrases from rivals' titles.
4. Judge them with `gato_aso_judge_keyword_relevance`, then score only relevant and partial terms with `gato_aso_score_keywords`.
5. Keep a term only when people search it, the app serves that need, and its reachable rank beats today's rank.

Report one table, best gain first: the search, our rank, the rival's rank, the rank we can reach, "up to" downloads a day, and where the term would go. Below it:

- what was left out and why, in one line per reason;
- rivals' brand names as information only, with the store's rule on using them;
- what is an inference. A rival's hidden keyword field cannot be read, so a term missing from its visible text is only a likely keyword-field entry.
