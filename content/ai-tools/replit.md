---
layout: docs
title: Replit MCP integration - Flowbite
linkTitle: Replit
description: Add the Flowbite MCP server to Replit Agent and use Tailwind CSS layout examples to build application pages that work with your existing routes and data
group: ai-tools
toc: true
guide_steps: true
previous: Lovable
previousLink: ai-tools/lovable/
next: v0
nextLink: ai-tools/v0/
---

Use a [personal MCP server in Replit](https://docs.replit.com/build/connect-via-mcp) to give Agent UI context as it edits a project. Flowbite can help with the structure of the page while your Replit app continues to provide the data.

## Add a personal MCP server

This connection requires a [hosted callback approved by Flowbite](/docs/getting-started/mcp/#browser-sign-in-for-hosted-tools). If you see `invalid_redirect_uri`, check the callback before continuing.

1. Open **Settings**, select **Integrations** and go to **Your integrations**. Choose **Add custom** and then **Add personal MCP server**.
2. Enter `Flowbite` for the display name and paste the MCP server URL.

   {{< code id="code-replit-server" lang="text" file="Server URL" icon="file" >}}
{{< param mcp_server_url >}}
{{< /code >}}

3. Leave custom headers empty and select **Test & save**. Follow the browser prompt to authorize the connection.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Freplit%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Freplit%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Replit.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Check the connection status under **MCP Servers**. Open your project and ask Agent to use Flowbite to find a suitable application layout.

## Use Flowbite as project context

Give Agent a route and describe the data it already receives. Ask it to run your app and check the new layout against the real states in your preview.

{{< prompt >}}
Use Flowbite to improve the customers page. Keep the current database queries and pagination. Add an empty state and a loading state, then check the preview with a narrow screen.
{{< /prompt >}}

## Manage access

Use a personal server for licensed resources. Your application does not need Flowbite credentials in its runtime settings to use this connector in Agent.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
