---
layout: docs
title: Cursor MCP integration - Flowbite
linkTitle: Cursor
description: Learn how to connect Cursor to the Flowbite MCP server so the agent can use Tailwind CSS layouts and component patterns when editing an existing codebase
group: ai-tools
toc: true
guide_steps: true
previous: Antigravity
previousLink: ai-tools/antigravity/
next: Z.ai
nextLink: ai-tools/z-ai/
---

Open a project in [Cursor](https://cursor.com/guides/coding-agent-mcp) and give the agent access to the Flowbite patterns that fit the files you’re editing. For example, you can select a sidebar component and ask Cursor to improve its behavior on smaller screens.

## Configure Cursor for your project

1. Open the root of your project and create `.cursor/mcp.json`. To make Flowbite available across projects, use `~/.cursor/mcp.json` instead.
2. Add the `flowbite` entry under `mcpServers`. If you already have servers configured, keep their entries in the same object.

   {{< code id="code-cursor-server" lang="json" file=".cursor/mcp.json" icon="file" >}}
{
  "mcpServers": {
    "flowbite": { "url": "{{< param mcp_server_url >}}" }
  }
}
{{< /code >}}

3. Save the file. Open Cursor’s MCP settings, enable `flowbite` and select **Connect** when prompted.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fcursor%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fcursor%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Cursor.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Return to Cursor and check that `search_blocks` and `get_block` appear under `flowbite`. Enable them for the current agent session.

## Use Flowbite as project context

Select the component in the editor and include it in the agent chat. You can save the general instruction to check Flowbite before changing layouts in a project rule under `.cursor/rules/`.

{{< prompt >}}
Use Flowbite’s navigation patterns to turn the selected sidebar into a drawer on mobile. Keep the desktop width and active route styling. Make sure Escape closes the drawer and focus returns to the menu button.
{{< /prompt >}}

## Manage access

If the server appears twice, check both configuration files. Keep one `flowbite` entry in the scope you want to use.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
