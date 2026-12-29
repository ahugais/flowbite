---
layout: docs
title: Windsurf MCP integration - Flowbite
linkTitle: Windsurf
description: Connect Cascade in Windsurf to Flowbite and use responsive examples from the MCP server to build layouts with your existing Tailwind CSS classes and application data
group: ai-tools
toc: true
guide_steps: true
previous: VS Code
previousLink: ai-tools/vscode/
next: JetBrains
nextLink: ai-tools/jetbrains/
---

Use the [Cascade MCP integration](https://docs.devin.ai/windsurf/plugins/cascade/mcp) to give Windsurf a reference for UI changes that span several files. You can ask Cascade to follow the same layout conventions on a list page and a detail page.

## Configure Flowbite in Cascade

1. Open Windsurf’s MCP server settings and choose the option to open the MCP configuration file.
2. Add `flowbite` to `mcpServers`. Keep the entries for any other servers in the file.

   {{< code id="code-windsurf-server" lang="json" file="mcp_config.json" icon="file" >}}
{
  "mcpServers": {
    "flowbite": { "serverUrl": "{{< param mcp_server_url >}}" }
  }
}
{{< /code >}}

3. Save the file, refresh the server list in Cascade and enable Flowbite. Start authentication from the Flowbite entry if the browser hasn’t opened.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fwindsurf%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fwindsurf%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Windsurf.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Check the tools under `flowbite` in Cascade. For a UI task, make sure the agent can search for blocks and read their source.

## Use Flowbite as project context

Open two related views in your workspace and tell Cascade which parts should look the same. You can reuse the instruction as a workspace rule for subsequent changes.

{{< prompt >}}
Use Flowbite to make our order list and order detail headers consistent. Reuse the breadcrumb and status badge from the detail page. Keep all existing links, and let the actions wrap on small screens.
{{< /prompt >}}

## Manage access

If the entry is missing, open the configuration again from Windsurf and confirm you edited the active file. Your organization may also restrict custom MCP servers.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
