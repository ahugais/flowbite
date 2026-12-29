---
layout: docs
title: Zed MCP integration - Flowbite
linkTitle: Zed
description: Use Flowbite as a context server in Zed so the Agent Panel can reference UI blocks, responsive layouts and interaction patterns from your Tailwind CSS project
group: ai-tools
toc: true
guide_steps: true
previous: JetBrains
previousLink: ai-tools/jetbrains/
next: GitHub Copilot
nextLink: ai-tools/github-copilot/
---

[Zed](https://zed.dev/docs/ai/mcp) calls MCP integrations context servers. Once the remote server is connected, you can select a component in the editor and ask the agent to compare it to a Flowbite pattern.

## Add a context server in Zed

1. Open your Zed settings file from the command palette. Find the `context_servers` object or create it at the top level of the file.
2. Add the Flowbite URL with no authorization header. Preserve your other settings and existing servers.

   {{< code id="code-zed-server" lang="json" file="settings.json" icon="file" >}}
{
  "context_servers": {
    "flowbite": { "url": "{{< param mcp_server_url >}}" }
  }
}
{{< /code >}}

3. Save the settings and open the Agent Panel. Select Flowbite and follow the sign-in prompt.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fzed%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fzed%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Zed.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Check that the server is connected and that the active agent profile allows Flowbite tools. Ask the agent to find a navigation example with `search_blocks`.

## Use Flowbite as project context

Select the part of the component that handles layout and attach it to the agent thread. Ask for a small change that leaves the rest of the implementation alone.

{{< prompt >}}
Use a Flowbite navbar as a reference for the selected menu. Keep the current links and keyboard shortcuts. Show a patch that collapses the menu before the links start wrapping.
{{< /prompt >}}

## Manage access

If you’re using an external agent through Zed, check its MCP settings as well. You can test with Zed’s built-in agent first to isolate the connection.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
