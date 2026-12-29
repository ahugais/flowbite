---
layout: docs
title: Qwen MCP integration - Flowbite
linkTitle: Qwen
description: Set up Flowbite in Qwen Code to give your terminal agent access to Tailwind CSS layouts and component patterns for multilingual and responsive user interfaces
group: ai-tools
toc: true
guide_steps: true
previous: Cline
previousLink: ai-tools/cline/
next: Amp
nextLink: ai-tools/amp/
---

[Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/developers/tools/mcp-server/) can load Flowbite through an HTTP entry in your project settings. This gives the agent a reference when it needs to adapt a layout to your content and languages.

## Set up Qwen Code

1. Open `.qwen/settings.json` in your project, or use `~/.qwen/settings.json` for your personal configuration.
2. Add `flowbite` to `mcpServers`. Qwen Code uses `httpUrl` for Streamable HTTP.

   {{< code id="code-qwen-server" lang="json" file=".qwen/settings.json" icon="file" >}}
{
  "mcpServers": {
    "flowbite": { "httpUrl": "{{< param mcp_server_url >}}" }
  }
}
{{< /code >}}

3. Save the file and start `qwen` in your project. Open `/mcp` and follow the browser authorization prompt for Flowbite.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fqwen%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fqwen%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Qwen.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Check `/mcp` again. Confirm that the Flowbite tools are available and ask Qwen to find a navigation pattern using `search_blocks`.

## Use Flowbite as project context

Give Qwen the component path and the translation files it should use. Let the agent choose a suitable Flowbite example and ask it to account for the longer labels in your project.

{{< prompt >}}
Use Flowbite to improve the language picker in our header. Keep the translation keys and locale routes. Check long language names, keyboard navigation and right-to-left layouts on mobile.
{{< /prompt >}}

## Manage access

If connection attempts use the legacy SSE transport, check that the field is spelled `httpUrl` and restart the session after saving it.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
