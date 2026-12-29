---
layout: docs
title: Mistral MCP integration - Flowbite
linkTitle: Mistral
description: Connect Mistral Vibe to the Flowbite MCP server and use the UI context from Flowbite to build pages with responsive Tailwind CSS layouts in your terminal
group: ai-tools
toc: true
guide_steps: true
previous: Eve
previousLink: ai-tools/eve/
next: OpenCode
nextLink: ai-tools/opencode/
---

Use [Mistral Vibe Code](https://docs.mistral.ai/vibe/code/cli/mcp-servers) in a project you already have open in your terminal. Vibe can consult Flowbite for patterns such as search, navigation and forms, then adapt them to your framework.

## Add Flowbite to Mistral Vibe

1. Open a terminal on the computer where you run Vibe. Make sure `vibe` is available and change to your project directory.
2. Add a remote server called `flowbite`. Vibe starts the browser sign-in when you add the URL.

   {{< code id="code-mistral-server" lang="bash" >}}
vibe mcp add flowbite --url {{< param mcp_server_url >}}
{{< /code >}}

3. If you already added Flowbite, start `vibe` and run `/mcp login flowbite` in the session to sign in again.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fmistral%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fmistral%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Mistral.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Return to Vibe and open `/mcp` to inspect the connection. Ask Vibe to use `search_blocks` for an example of a table header.

## Use Flowbite as project context

Start with a description of a task and the page that needs to change. Give Vibe the names of the components it should reuse and ask it to consult Flowbite when it needs a layout reference.

{{< prompt >}}
Improve the toolbar above our inventory table using Flowbite. Keep the current search query and filters in the URL. Fit the actions on one row on desktop and make them easy to reach on a small phone.
{{< /prompt >}}

## Connect Mistral Work in the browser

If you prefer [Mistral Work](https://docs.mistral.ai/vibe/work/web/connectors/mcp-connectors), check that Flowbite has approved the [hosted callback](/docs/getting-started/mcp/#browser-sign-in-for-hosted-tools) for your connection.

1. Open **Connectors**, select **Add Connector** and choose **Custom MCP Connector**.
2. Enter `flowbite` for the connector name and paste the server address.

   {{< code id="code-mistral-work" lang="text" file="Server URL" icon="file" >}}
{{< param mcp_server_url >}}
{{< /code >}}

3. Click **Connect** and complete the [Flowbite sign-in steps](#sign-in-with-flowbite) in the browser. Enable the connector in your chat and ask it to find a table header.

## Manage access

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
