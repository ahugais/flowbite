---
layout: docs
title: Hermes MCP integration - Flowbite
linkTitle: Hermes
description: Set up Hermes Agent with the Flowbite MCP server to compare UI patterns and plan changes to a Tailwind CSS application before editing the project
group: ai-tools
toc: true
guide_steps: true
previous: Z.ai
previousLink: ai-tools/z-ai/
next: OpenClaw
nextLink: ai-tools/openclaw/
---

Use [Hermes Agent](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp/) to turn a feature request into a layout plan. You can choose which Flowbite tools Hermes can call when you add the server.

## Add Flowbite to Hermes Agent

1. Open a terminal with the Hermes profile you use for this project. Run the setup on a computer where you can complete browser sign-in.
2. Register the remote server and request OAuth authentication.

   {{< code id="code-hermes-server" lang="bash" >}}
hermes mcp add flowbite --url {{< param mcp_server_url >}} --auth oauth
{{< /code >}}

3. Hermes opens the authorization request before it lists the available tools. Keep the terminal open while you approve it.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fhermes%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fhermes%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Hermes.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. In the terminal, select `search_blocks` and `get_block` for layout work. Finish the setup and start a new Hermes session.

## Use Flowbite as project context

Give Hermes the path to the view you want to update. Ask for the layout decisions first so you can review how a Flowbite pattern will fit the page before any edits.

{{< prompt >}}
Review our orders page against the order history patterns in Flowbite. Sketch a mobile layout that keeps the order date, total and status visible. List the components we can reuse before changing any files.
{{< /prompt >}}

## Manage access

If Hermes sees the server but cannot read a chosen block, check whether you enabled `get_block` in the tool selection.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
