---
layout: docs
title: Codex MCP integration - Flowbite
linkTitle: Codex
description: Learn how to use the Flowbite MCP server to give Codex the UI context it needs to build pages with consistent spacing, typography, and colors using Tailwind CSS
group: ai-tools
toc: true
guide_steps: true
previous: Claude
previousLink: ai-tools/claude/
next: Grok Build
nextLink: ai-tools/grok-build/
---

Connect the [Codex CLI](https://developers.openai.com/codex/mcp/) to your Flowbite Pro account to give Codex a reference for building and updating your UI. When you describe a change, Codex can consult Flowbite layouts, compare them with your existing components and adapt the markup to your project.

## Add the remote server

Open a terminal in your project and run this command to register Flowbite with Codex.

{{< code id="code-codex-add" lang="bash" >}}
codex mcp add flowbite --url {{< param mcp_server_url >}}
{{< /code >}}

## Sign in with Flowbite

1. If Codex hasn’t opened your browser automatically, start the sign-in flow from the terminal.

   {{< code id="code-codex-login" lang="bash" >}}
codex mcp login flowbite
{{< /code >}}

2. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fcodex%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fcodex%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab your AI tool opened to return to the connection request.
3. Check that the request came from the Codex session you just started. Review the return address and select **Allow access**.
4. Return to your terminal. Run `codex mcp list` to confirm Flowbite is enabled, then start Codex and enter `/mcp` to inspect the available tools.

## Use Flowbite as project context

Add the following to the [project instructions](https://developers.openai.com/codex/guides/agents-md/) in `AGENTS.md` at the root of your project. This tells Codex when to consult Flowbite so you can describe the feature you’re building without naming a block in every prompt.

{{< code id="code-codex-context" lang="text" file="AGENTS.md" icon="file" >}}
When building or updating UI, use Flowbite MCP to check relevant patterns.
Reuse our existing components, theme tokens and responsive breakpoints.
Preserve business logic, accessibility and event handlers.
{{< /code >}}

## Build a pricing section

Describe the change you want to make to your page. For example, you can ask Codex to add billing options to an existing pricing section without choosing a layout first.

{{< prompt >}}
Add a monthly and yearly billing switch to the pricing page. Use our existing plan names and checkout handlers. Check the mobile layout and show me the diff.
{{< /prompt >}}

If you have a specific section in mind, include its title or link in your prompt. Here’s how to use [Pricing plan with toggle switch](/blocks/marketing/pricing/#pricing-plan-with-toggle-switch).

{{< prompt >}}
Use the Flowbite “Pricing plan with toggle switch” layout for this section. Adapt the switch to our existing plan data.
{{< /prompt >}}

## Manage access

Open [MCP Settings](/dashboard/mcp-settings/) to see daily activity, check your remaining monthly allowance or revoke access for Codex. Your connected apps share **1,000 tool calls per month**.

If the server appears disconnected, check its URL with `codex mcp list` and run the login command again.
