---
layout: docs
title: Grok Build MCP integration - Flowbite
linkTitle: Grok Build
description: Get started with the Flowbite MCP server in Grok Build and use our Tailwind CSS forms, tables, and dashboard layouts as a foundation for building web applications
group: ai-tools
toc: true
guide_steps: true
previous: Codex
previousLink: ai-tools/codex/
next: Antigravity
nextLink: ai-tools/antigravity/
---

Connect the [Grok Build Agents Window](https://docs.grok.com/build/agents-window/mcp) to your Flowbite Pro account to give Grok a reference for your application’s UI. Grok can use Flowbite patterns for forms, tables and navigation when you add a feature or update a dashboard.

## Add the server

1. Open the personal MCP configuration at `~/.cursor/mcp.json`. Create the file if this is your first connection.
2. Add the configuration below. If you already have servers, copy just the `flowbite` entry into your existing `mcpServers` object.

   {{< code id="code-grok-config" lang="json" icon="file" file="mcp.json" >}}
{
  "mcpServers": {
    "flowbite": { "url": "{{< param mcp_server_url >}}" }
  }
}
{{< /code >}}

3. Save the file. Open **Customize** in the Agents Window, refresh the MCP server list and enable **flowbite**.

## Sign in with Flowbite

1. Start authentication for **flowbite** and open the sign-in page in your browser when prompted.
2. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fgrok-build%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fgrok-build%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab your AI tool opened to return to the connection request.
3. Check the client name and return address. If you started the request, select **Allow access**.
4. Return to Grok Build and confirm that the Flowbite tools are available. If the list is empty, refresh the server connection.

## Use Flowbite as project context

Add the following to the [project instructions](https://docs.grok.com/build/agents-window/rules) in `AGENTS.md` at the root of your project. This tells Grok Build when to consult Flowbite so you can describe the feature you’re building without naming a block in every prompt.

{{< code id="code-grok-build-context" lang="text" file="AGENTS.md" icon="file" >}}
Use Flowbite MCP for UI patterns when adding or changing dashboard features.
Reuse our components, spacing scale and dark mode colors.
Keep the current data fetching and keyboard controls.
{{< /code >}}

## Find a dashboard layout

Describe the workflow you want to improve. Grok can compare your dashboard with relevant Flowbite examples and suggest a layout that works with the filters you already have.

{{< prompt >}}
Let users filter orders by date range. Keep search and export visible, stack the filters on small screens and reuse our existing table query.
{{< /prompt >}}

If you have a specific section in mind, include its title or link in your prompt. Here’s how to use [Table header with date range picker filter](/blocks/application/table-headers/#table-header-with-date-range-picker-filter).

{{< prompt >}}
Adapt the Flowbite “Table header with date range picker filter” to our orders page. Connect the date fields to our existing filters.
{{< /prompt >}}

## Manage access

Open [MCP Settings](/dashboard/mcp-settings/) to see daily activity, check your remaining monthly allowance or revoke access for Grok Build. Your connected apps share **1,000 tool calls per month**.

If the server doesn’t appear, check the `url` property in `mcp.json` and refresh the server list.
