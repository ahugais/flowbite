---
layout: docs
title: Tailwind CSS MCP Server - Flowbite
description: Connect your AI coding agent, editor or chat app to the Flowbite MCP server to build consistent interfaces with Tailwind CSS components, UI blocks and design files.
group: getting-started
toc: true
guide_steps: true

previous: TypeScript
previousLink: getting-started/typescript/
next: LLM
nextLink: getting-started/llm/
---

Connect your AI coding tool to Flowbite once and give it a starting point for the UI changes you make across your project. Describe the feature you need and your agent can consult Flowbite layouts, responsive styles and interaction patterns alongside your existing code.

## Connect your account

1. Add a remote MCP server named `flowbite` in your AI tool. Choose **Streamable HTTP** and paste the server URL below.

   {{< code id="code-mcp-url" lang="text" file="Server URL" icon="file" >}}
{{< param mcp_server_url >}}
{{< /code >}}

2. Select **Connect** or **Authenticate**. A browser window opens on Flowbite.
3. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fgetting-started%2Fmcp%2F%23connect-your-account) or [create an account](/register/?next=%2Fdocs%2Fgetting-started%2Fmcp%2F%23connect-your-account). Complete sign-in in the browser tab your AI tool opened to return to the connection request.
4. Check the app name and return address. If you recognize the request, select **Allow access** and return to your AI tool.

Keep your email verification code in the Flowbite sign-in window. To finish a connection, use the browser tab opened by your AI tool.

## Integration guides

Choose the tool you use to build your interface. Each guide includes the connection settings and an example you can adapt to your own project.

- **Editors and extensions** — [Cursor](/docs/ai-tools/cursor/), [VS Code](/docs/ai-tools/vscode/), [Windsurf](/docs/ai-tools/windsurf/), [JetBrains](/docs/ai-tools/jetbrains/), [Zed](/docs/ai-tools/zed/), [Cline](/docs/ai-tools/cline/), [Antigravity](/docs/ai-tools/antigravity/), [Z.ai](/docs/ai-tools/z-ai/).
- **Coding agents and terminals** — [Claude](/docs/ai-tools/claude/), [Codex](/docs/ai-tools/codex/), [Grok Build](/docs/ai-tools/grok-build/), [OpenCode](/docs/ai-tools/opencode/), [GitHub Copilot](/docs/ai-tools/github-copilot/), [Mistral](/docs/ai-tools/mistral/), [Qwen](/docs/ai-tools/qwen/), [Amp](/docs/ai-tools/amp/), [Goose](/docs/ai-tools/goose/).
- **Agent frameworks and assistants** — [Hermes](/docs/ai-tools/hermes/), [OpenClaw](/docs/ai-tools/openclaw/), [Eve](/docs/ai-tools/eve/).
- **Web app builders** — [Lovable](/docs/ai-tools/lovable/), [Replit](/docs/ai-tools/replit/), [v0](/docs/ai-tools/v0/).

### Browser sign-in for hosted tools

Some hosted tools send you back to their own website after you sign in. Flowbite must recognize that exact return address. If you see `invalid_redirect_uri`, use a local client such as [OpenCode](/docs/ai-tools/opencode/) and [contact us](/contact/) with the app name and callback domain. Keep the full authorization URL, codes and tokens private.

## Claude

Add Flowbite in Claude Code and use `/mcp` to authenticate. [Follow the Claude guide](/docs/ai-tools/claude/).

{{< code id="code-mcp-claude" lang="bash" >}}
claude mcp add --transport http flowbite {{< param mcp_server_url >}}
{{< /code >}}

## Codex

Register the URL in the Codex CLI. If the browser doesn’t open, run `codex mcp login flowbite`. [Follow the Codex guide](/docs/ai-tools/codex/).

{{< code id="code-mcp-codex" lang="bash" >}}
codex mcp add flowbite --url {{< param mcp_server_url >}}
{{< /code >}}

## Grok Build

Add Flowbite to your personal MCP configuration, then connect from **Customize**. [Follow the Grok Build guide](/docs/ai-tools/grok-build/).

{{< code id="code-mcp-grok" lang="json" icon="file" file="mcp.json" >}}
{
  "mcpServers": {
    "flowbite": { "url": "{{< param mcp_server_url >}}" }
  }
}
{{< /code >}}

## Antigravity

Use the server manager to add the URL and authenticate in the browser. [Follow the Antigravity guide](/docs/ai-tools/antigravity/).

{{< code id="code-mcp-antigravity" lang="json" icon="file" file="mcp_config.json" >}}
{
  "mcpServers": {
    "flowbite": { "serverUrl": "{{< param mcp_server_url >}}" }
  }
}
{{< /code >}}

## Use Flowbite as project context

Add a short instruction to your project so your agent knows when to consult Flowbite. If your tool only supports chat, include the instruction in your first message.

{{< prompt >}}
When building or changing a user interface, use Flowbite MCP to check relevant layouts and interaction patterns. Adapt them to our existing components, theme and accessibility requirements.
{{< /prompt >}}

You can now ask for a change in plain language. The agent can look up examples as needed.

{{< prompt >}}
Make the search filters easier to use on mobile.
{{< /prompt >}}

## Try a block

To use a particular section, include its title or a link from [Flowbite Blocks](/blocks/) in your request.

{{< prompt >}}
Use the Flowbite “Hero section with search bar” as a reference for our homepage. Keep the existing search handler and show me which image files I need locally.
{{< /prompt >}}

## Available tools

- `get_account` checks which account is connected. Only request this in a private conversation because the response can include your name and email address.
- `search_blocks` finds accessible blocks by title, section or category. Use the returned ID to select a block.
- `get_block` reads one file at a time. Choose edition `v5` or `v3` and request `html`, `css`, `js`, or `head` when available. Pass `nextOffset` as `offset` to continue a long file.
- `list_assets` lists the products and release versions covered by your license.
- `get_asset` retrieves a private download link for a release you select. Confirm the version before approving the request and keep the link private.

## Usage limits

Each [Flowbite Pro](/pro/) account has **1,000 tool calls per calendar month**, shared across all connected apps. Usage resets on the first day of each month at midnight UTC. Each authorized tool request counts, including follow-up pages, file chunks and requests for unavailable items. Connecting and listing tool definitions are free.

Developer accounts have access to licensed block source and product files. Designer accounts have access to free blocks and licensed design files. The server checks your current license on each call.

## Manage connections

Open [MCP Settings](/dashboard/mcp-settings/) to see your daily activity, check your monthly total and revoke access for a connected app. You can connect up to five apps. Access expires after 90 days. Reconnecting keeps your current monthly usage.
