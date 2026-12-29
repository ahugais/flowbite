---
layout: docs
title: Z.ai MCP integration - Flowbite
linkTitle: Z.ai
description: Connect Z.ai’s ZCode editor to the Flowbite MCP server and use responsive layout examples alongside your own components, colors and typography
group: ai-tools
toc: true
guide_steps: true
previous: Cursor
previousLink: ai-tools/cursor/
next: Hermes
nextLink: ai-tools/hermes/
---

[ZCode by Z.ai](https://zcode.z.ai/en/docs/mcp-services) can connect to Flowbite for a single workspace or across your projects. Choose a workspace when you want the agent to follow a particular application’s components and theme.

## Add an HTTP server in ZCode

1. Open the MCP settings and select your project under **Workspaces**. Choose **User** if you want to use Flowbite everywhere.
2. Click **New**, select **Form**, enter `flowbite` for the name and choose the remote **HTTP** option. Paste the server URL.

   {{< code id="code-z-ai-server" lang="text" file="Server URL" icon="file" >}}
{{< param mcp_server_url >}}
{{< /code >}}

3. Leave the headers empty and click **Save**. Trust the workspace if you recognize it, then choose **Open authorization** on the Flowbite row.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fz-ai%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fz-ai%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Z.ai.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Start a new ZCode session in the same workspace. Expand the server’s tools and confirm that `search_blocks` is available.

## Use Flowbite as project context

Open the page you want to update and point ZCode to a component that already uses the right spacing and colors. Use it as the reference for the rest of the page.

{{< prompt >}}
Use Flowbite to plan the profile form on our settings page. Follow the spacing in our billing form, keep the current validation and stack first and last name on mobile.
{{< /prompt >}}

## Manage access

If a running task cannot see the server, start a new one. Check the workspace scope before creating a second connection.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
