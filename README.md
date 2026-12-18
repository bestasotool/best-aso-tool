# Best ASO Tool

App Store and Google Play optimization inside Claude and ChatGPT. Ask about your app in plain language; Best ASO Tool finds the searches it can realistically win, drafts listings for them, tests the drafts against your live listing, and measures what each release changed.

## What you can ask

- "Audit my app's store listing and show the biggest gains first."
- "Which searches do my competitors win that my app could realistically win?"
- "Which languages should I localize into next, and why?"
- "Draft a new US title and subtitle, and tell me if they beat the live ones."
- "Did my last release improve App Store search downloads?"

## Install

In Claude Code:

```
/plugin install best-aso-tool --marketplace bestasotool/best-aso-tool
```

In Claude on the web or desktop, open **Customize → Plugins → Add → Add marketplace** and enter `bestasotool/best-aso-tool`. Sign in to Gato when asked.

## Skills

| Skill | Use it for |
| --- | --- |
| `start` | Connecting, and what to work on next |
| `audit` | A short, ranked diagnosis of the live listing |
| `competitor-gaps` | Searches rivals win that you could win |
| `localize` | Choosing languages and countries, then drafting them |
| `release-review` | Whether a release worked, and what it taught |
| `app-store` | The full App Store method, through to release |
| `google-play` | The full Google Play method, through to release |

## What it can change

- Research, drafts and tracking are saved in Gato.
- A store listing changes only after you see the exact change and approve it.
- Apple Search Ads is not part of Best ASO Tool: it cannot read or change campaigns, bids or keywords.

## Requirements

A Gato account with access to a project. Access is by invitation: https://gato.app. Some figures need App Store Connect or Google Play connected in Gato.

## Development

Node 22 or later. There are no dependencies to install.

```bash
npm test
```

`skills/app-store`, `skills/google-play` and `tools.json` are generated from Gato. Change them there, then run:

```bash
npm run sync -- /path/to/marketing-automation-mastra
```

The sync fails if Gato's wording moved past one of its edits, so nothing out of scope slips through. The other skills are edited here. Publishing steps are in [docs/release.md](docs/release.md).

Support: support@gato.app
