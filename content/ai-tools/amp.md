---
layout: docs
title: Amp MCP integration - Flowbite
linkTitle: Amp
description: Connect the Amp CLI to the Flowbite MCP server so your agent can check UI examples and adapt layouts to the components and conventions in your repository
group: ai-tools
toc: true
guide_steps: true
previous: Qwen
previousLink: ai-tools/qwen/
next: Goose
nextLink: ai-tools/goose/
---

Use [Amp’s local MCP configuration](https://ampcode.com/docs/customize/mcp) to register the hosted Flowbite URL. You can keep Flowbite available across terminal sessions while choosing when the agent should consult it.

## Connect from the Amp CLI

1. Open a terminal with the Amp CLI installed. Use the same user profile you use for your project.
2. Register the server with the local Amp client.

   {{< code id="code-amp-server" lang="bash" >}}
amp mcp add flowbite {{< param mcp_server_url >}}
{{< /code >}}

3. Start `amp` in your repository. Follow the browser prompt for Flowbite when the terminal interface opens.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Famp%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Famp%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Amp.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Return to Amp and ask it to find a Flowbite dashboard pattern using `search_blocks`. Review the tool call before asking it to edit any code.

## Use Flowbite as project context

Use `AGENTS.md` to tell Amp which UI conventions to keep across the repository. Include a reference to your design tokens and describe the situations where the agent should check Flowbite.

{{< prompt >}}
Use Flowbite to compare the metric cards on our dashboard. Reuse our number formatter and grid utilities. Show me how to align cards when a subtitle wraps or a metric is missing.
{{< /prompt >}}

## Manage access

The command above saves the server in Amp’s local configuration. Check that entry if you switch machines or use a different Amp runner.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
