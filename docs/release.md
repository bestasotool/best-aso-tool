# Publishing Best ASO Tool

`npm run check:release` lists the blockers it can detect. It must pass before either submission.

## Server

- `https://ads.gato.app/mcp/gato-aso` serves exactly the tools in `tools.json`, with OAuth metadata for that address.
- Every tool has a `title` and explicit `readOnlyHint`, `destructiveHint` and `openWorldHint`.
- Tool descriptions and server instructions mention only tools on this server.
- `/.well-known/openai-apps-challenge` returns the token OpenAI issues.

## Listing

- Public privacy policy, terms and support pages, added to both manifests.
- A demo recording, added as `review.demo_recording_url` in `plugin.json`.
- The category in `plugin.json` confirmed against the choices in OpenAI's dashboard.
- A reviewer account with sample app data and no two-factor prompt. Enter it in the dashboards, never in this repository.
- A way for people who find the listing to get access to Gato.

## Claude

1. Run `claude plugin validate . --strict`.
2. Make the GitHub repository public.
3. Submit the server as a connector and this repository as a plugin bundle at https://claude.ai/directory/manage.

## ChatGPT

1. Add the server at https://chatgpt.com/plugins and run the eight review cases in `plugin.json`.
2. Run `npm run package:chatgpt`.
3. Upload the ZIP at https://platform.openai.com/plugins from a verified developer identity.
