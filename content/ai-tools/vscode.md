---
layout: docs
title: VS Code MCP integration - Flowbite
linkTitle: VS Code
description: Use the Flowbite MCP server in Visual Studio Code to give Copilot Chat access to responsive UI patterns while working with your own components and design tokens
group: ai-tools
toc: true
guide_steps: true
previous: OpenCode
previousLink: ai-tools/opencode/
next: Windsurf
nextLink: ai-tools/windsurf/
---

[Visual Studio Code](https://code.visualstudio.com/docs/agent-customization/mcp-servers) lets you select the tools an agent can use in a chat. Connect Flowbite at the workspace level when you want to use the same setup across a team while keeping each person’s sign-in separate.

## Add an MCP server in VS Code

1. Open your project and run **MCP: Add Server** from the Command Palette. Select **HTTP** for the transport.
2. Paste the remote URL when VS Code asks for the server address.

   {{< code id="code-vscode-server" lang="text" file="Server URL" icon="file" >}}
{{< param mcp_server_url >}}
{{< /code >}}

3. Enter `flowbite` as the server ID and choose the workspace or your user profile. Review the server address before starting it. If needed, use **MCP: List Servers** to select and start Flowbite.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fvscode%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fvscode%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by VS Code.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Open Copilot Chat in agent mode. In the tools picker, expand `flowbite` and enable `search_blocks` and `get_block` for this task.

## Use Flowbite as project context

Attach the file you’re editing and the component that defines your theme to the same conversation. Use `.github/copilot-instructions.md` for UI conventions you want to apply across the repository.

{{< prompt >}}
Use Flowbite to improve the validation states in this form. Keep the existing field names and submission logic. Associate each message with its input and focus the first invalid field after submission.
{{< /prompt >}}

## Manage access

For the terminal version of Copilot, follow the [GitHub Copilot CLI guide](/docs/ai-tools/github-copilot/).

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
