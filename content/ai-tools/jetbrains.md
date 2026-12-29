---
layout: docs
title: JetBrains MCP integration - Flowbite
linkTitle: JetBrains
description: Learn how to connect JetBrains Junie to the Flowbite MCP server and use Tailwind CSS components and layout examples as a reference when editing application views
group: ai-tools
toc: true
guide_steps: true
previous: Windsurf
previousLink: ai-tools/windsurf/
next: Zed
nextLink: ai-tools/zed/
---

Configure [JetBrains Junie](https://junie.jetbrains.com/docs/junie-cli-mcp-configuration.html) for the project you have open in your IDE. Junie can check Flowbite examples while keeping your existing view templates, routes and form bindings.

## Configure Junie for your project

1. Open the project root and create `.junie/mcp/mcp.json`. Use `~/.junie/mcp/mcp.json` if you want the same server available in all Junie projects.
2. Merge this entry into `mcpServers`. The `url` field tells Junie to use a remote HTTP connection.

   {{< code id="code-jetbrains-server" lang="json" file=".junie/mcp/mcp.json" icon="file" >}}
{
  "mcpServers": {
    "flowbite": { "url": "{{< param mcp_server_url >}}" }
  }
}
{{< /code >}}

3. Open the Junie CLI in your project and run `/mcp`. When Junie is idle, enter `/mcp authorize flowbite` to start browser sign-in.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fjetbrains%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fjetbrains%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by JetBrains.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Use `/mcp flowbite` to check the tools Junie discovered. Select `search_blocks` and `get_block` for the layout work.

## Use Flowbite as project context

Point Junie to the template and its existing controller. Explain which parts of the template provide real data so the agent can preserve them when adapting the Flowbite markup.

{{< prompt >}}
Use Flowbite to improve our account recovery view. Keep the template’s CSRF field, route helpers and server error messages. Show how the form looks with a validation error and a successful submission.
{{< /prompt >}}

## Manage access

If you use [JetBrains AI Assistant](https://www.jetbrains.com/help/ai-assistant/mcp.html) directly, add the same HTTP server in its MCP settings. Check the server list in the client you’re running.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
