# Publishing Best ASO Tool

`npm run check:release` lists the blockers it can detect. It must pass before either submission.

## Server

- `https://app.bestasotool.com/mcp` serves exactly the tools in `tools.json`, with OAuth metadata for that address.
- Every tool has a `title` and explicit `readOnlyHint`, `destructiveHint` and `openWorldHint`.
- Tool descriptions and server instructions mention only tools on this server.
- `/.well-known/openai-apps-challenge` returns the token OpenAI issues.

## Listing

- Public privacy policy, terms and support pages, added to both manifests.
- A demo recording, added as `review.demo_recording_url` in `plugin.json`.
- The category in `plugin.json` confirmed against the choices in OpenAI's dashboard.
- A reviewer account with sample app data and no two-factor prompt. Enter it in the dashboards, never in this repository.
- A way for people who find the listing to get access: the request form at https://bestasotool.com.

## Claude

1. Run `claude plugin validate . --strict`.
2. Make the GitHub repository public.
3. Submit the server as a connector and this repository as a plugin bundle at https://claude.ai/directory/manage.

## ChatGPT

1. Add the server at https://chatgpt.com/plugins and run the eight review cases in `plugin.json`.
2. Run `npm run package:chatgpt`.
3. Upload the ZIP at https://platform.openai.com/plugins from a verified developer identity.

## MCP Registry

`server.json` describes the hosted server for the official MCP Registry (https://registry.modelcontextprotocol.io). `npm test` keeps its version and address in step with the manifests.

1. Install `mcp-publisher` (https://github.com/modelcontextprotocol/registry/releases).
2. Run `mcp-publisher login github` as a member of the `bestasotool` organization. The `io.github.bestasotool/` name is tied to that login.
3. Run `mcp-publisher publish` from the repository root.

## GitHub

- Set the repository description, website (https://bestasotool.com) and topics, so search and assistants can place the repository.
- After a sync that changes the tool set, update the counts and the tool table in `README.md`. `npm test` fails until they match `tools.json`.
