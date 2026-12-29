---
layout: docs
title: GitHub Copilot MCP integration - Flowbite
linkTitle: GitHub Copilot
description: Set up the Flowbite MCP server in GitHub Copilot CLI to give your agent access to component examples and design context when reviewing or implementing UI changes
group: ai-tools
toc: true
guide_steps: true
previous: Zed
previousLink: ai-tools/zed/
next: Cline
nextLink: ai-tools/cline/
---

Use [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers) in your local repository to compare a proposed change with Flowbite’s UI patterns. If you work in the VS Code chat panel, use the [VS Code guide](/docs/ai-tools/vscode/) instead.

## Add Flowbite in Copilot CLI

1. Start `copilot` in a local terminal and enter `/mcp add`. Use the Tab key to move between fields.
2. Set the server name to `flowbite`, choose **HTTP** and paste the URL.

   {{< code id="code-github-copilot-server" lang="text" file="Server URL" icon="file" >}}
{{< param mcp_server_url >}}
{{< /code >}}

3. Leave the HTTP headers empty. Enter `search_blocks,get_block` in **Tools** to limit the connection to block lookups. Press **Ctrl + S** to save and follow the browser prompt.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fgithub-copilot%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fgithub-copilot%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by GitHub Copilot.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Open `/mcp` and check that `flowbite` is enabled. Confirm the two tools you selected are available in your session.

## Use Flowbite as project context

Use a working tree or a branch with the changes you want reviewed. Ask Copilot to inspect the diff and consult Flowbite only for the UI patterns affected by the change.

{{< prompt >}}
Review the changes to the checkout form on this branch. Compare its steps with Flowbite’s checkout layouts. Flag clipped labels, missing focus states and controls that are hard to use on mobile before suggesting a patch.
{{< /prompt >}}

## Manage access

If you later want to inspect your licensed downloads, edit the tool selection to include `list_assets`. Keep the choice as narrow as the task allows.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
