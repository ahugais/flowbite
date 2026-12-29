---
layout: docs
title: OpenCode MCP integration - Flowbite
linkTitle: OpenCode
description: Learn how to use the Flowbite MCP server with OpenCode to give your coding agent layout examples, component source and design context for Tailwind CSS projects
group: ai-tools
toc: true
guide_steps: true
previous: Mistral
previousLink: ai-tools/mistral/
next: VS Code
nextLink: ai-tools/vscode/
---

Connect [OpenCode](https://opencode.ai/docs/mcp-servers/) to the hosted server once for your project. Your agent can look up a relevant Flowbite layout as you work, even when your prompt only describes the change you want to make.

## Register Flowbite in OpenCode

1. Open a terminal at the root of the project. Use the same directory when you start OpenCode so it can find the project configuration.
2. Add the remote server and check its status.

   {{< code id="code-opencode-server" lang="bash" >}}
opencode mcp add flowbite --url {{< param mcp_server_url >}}
opencode mcp list
{{< /code >}}

3. If the status is **needs authentication**, run `opencode mcp auth flowbite`. You can also start OpenCode, enter `/mcps` and select `flowbite` to sign in.

### Configure the project with JSON

If you manage servers in `opencode.json`, you can skip the add command and merge the following entry into your existing `mcp` object. Run `opencode mcp auth flowbite` from the project directory after saving.

{{< code id="code-opencode-config" lang="json" file="opencode.json" icon="file" >}}
{
  "mcp": {
    "flowbite": {
      "type": "remote",
      "url": "{{< param mcp_server_url >}}",
      "enabled": true
    }
  }
}
{{< /code >}}

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fopencode%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fopencode%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by OpenCode.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Run `opencode mcp list` again and check that `flowbite` is connected. In OpenCode, ask the agent to use `search_blocks` for a hero with a search field.

## Use Flowbite as project context

Add a sentence to your project’s `AGENTS.md` asking OpenCode to consult Flowbite for UI work and to reuse your existing components. Then describe the result you want in your prompt.

{{< prompt >}}
Add a search bar to the homepage hero. Use Flowbite for the layout and keep our current submit handler and field label. Show the mobile layout before changing the desktop version.
{{< /prompt >}}

## Manage access

To start from a particular design, include a link such as [Hero section with search bar](/blocks/marketing/hero/#hero-section-with-search-bar) in your request and ask OpenCode to adapt it.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
