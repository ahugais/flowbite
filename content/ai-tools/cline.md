---
layout: docs
title: Cline MCP integration - Flowbite
linkTitle: Cline
description: Connect Cline to Flowbite using Streamable HTTP and use the MCP tools to plan UI changes, inspect relevant source files and review the implementation in your editor
group: ai-tools
toc: true
guide_steps: true
previous: GitHub Copilot
previousLink: ai-tools/github-copilot/
next: Qwen
nextLink: ai-tools/qwen/
---

Use [Cline’s remote server settings](https://docs.cline.bot/mcp/mcp-overview) to connect to Flowbite from your editor. You can review a proposed layout in Plan mode and decide which files Cline should change in Act mode.

## Add Flowbite in the Cline extension

1. Open the MCP Servers view in Cline and select **Remote Servers**.
2. Enter `flowbite` as the server name and paste the following address into **Server URL**.

   {{< code id="code-cline-server" lang="text" file="Server URL" icon="file" >}}
{{< param mcp_server_url >}}
{{< /code >}}

3. Choose **Streamable HTTP**, click **Add Server** and follow the sign-in prompt. Use **Authorize OAuth** on the saved server if you need to open the prompt again.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fcline%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fcline%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Cline.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Expand the installed server to inspect the tools. Keep approval prompts enabled while you try a search and review which block Cline wants to read.

## Use Flowbite as project context

Start in Plan mode and ask Cline to compare the current component with an appropriate Flowbite example. Once you agree on the approach, switch to Act mode to apply the changes.

{{< prompt >}}
Use Flowbite to plan the empty state for our file manager. Keep the upload action and drag-and-drop behavior. Show me how the page will change for a user with read-only access.
{{< /prompt >}}

## Manage access

If an old server entry uses SSE, check that the new connection uses Streamable HTTP and the URL ends in `/mcp`.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
