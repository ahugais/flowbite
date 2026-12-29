---
layout: docs
title: Lovable MCP integration - Flowbite
linkTitle: Lovable
description: Use Flowbite as a chat connector in Lovable to bring responsive UI patterns and component examples into the pages you build for your project
group: ai-tools
toc: true
guide_steps: true
previous: Goose
previousLink: ai-tools/goose/
next: Replit
nextLink: ai-tools/replit/
---

A [custom MCP chat connector in Lovable](https://docs.lovable.dev/integrations/custom-mcp) lets you consult Flowbite while building a page. The connection belongs to your chat and its tools stay out of the published app.

## Create a personal chat connector

This connection requires a [hosted callback approved by Flowbite](/docs/getting-started/mcp/#browser-sign-in-for-hosted-tools). If you see `invalid_redirect_uri`, check the callback before continuing.

1. Open **Connectors** in Lovable. Select **Add custom** and choose **MCP server**. Check with your workspace administrator if custom servers are disabled.
2. Enter `Flowbite` as the server name. Keep **Direct connection** if offered and paste the server URL.

   {{< code id="code-lovable-server" lang="text" file="Server URL" icon="file" >}}
{{< param mcp_server_url >}}
{{< /code >}}

3. Select **OAuth**, then **Add & authorize**. Open the Flowbite sign-in page from the connection request.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Flovable%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Flovable%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Lovable.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Return to your project chat. Select the Flowbite connector and ask Lovable to find a landing page example before generating the page.

## Use Flowbite as project context

Describe your product and the actions visitors should take. Tell Lovable which existing sections it can reuse and ask for one change at a time so you can compare the preview.

{{< prompt >}}
Use Flowbite to design a newsletter section below our latest articles. Reuse our button colors, keep the current subscription endpoint and include clear success and error messages. Show the mobile preview.
{{< /prompt >}}

## Manage access

Each teammate connects their own account. If a chat cannot see Flowbite, check that it is enabled in the current workspace.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
