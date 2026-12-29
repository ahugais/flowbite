---
layout: docs
title: Antigravity MCP integration - Flowbite
linkTitle: Antigravity
description: Learn how to connect Google Antigravity to the Flowbite MCP server and use our Figma design files and Tailwind CSS components to build consistent user interfaces
group: ai-tools
toc: true
guide_steps: true
previous: Grok Build
previousLink: ai-tools/grok-build/
next: Cursor
nextLink: ai-tools/cursor/
---

Connect [Google Antigravity](https://antigravity.google/docs/mcp/) to your Flowbite Pro account so it can refer to Flowbite when designing and implementing your pages. Use the layouts, components and design files included in your edition to keep the interface consistent across screen sizes.

## Configure the server

1. Open the MCP server manager in Antigravity and choose the option to edit the raw configuration. You can also edit `~/.gemini/config/mcp_config.json` directly.
2. Add the configuration below. If the file already has an `mcpServers` object, add only the `flowbite` entry alongside your other servers.

   {{< code id="code-antigravity-config" lang="json" icon="file" file="mcp_config.json" >}}
{
  "mcpServers": {
    "flowbite": { "serverUrl": "{{< param mcp_server_url >}}" }
  }
}
{{< /code >}}

3. Save and refresh the server list. Check that **flowbite** appears.

## Sign in with Flowbite

1. Select **flowbite** and start authentication. In the CLI, open `/mcp`, choose the server marked **Auth Needed** and select **Authenticate**.
2. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fantigravity%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fantigravity%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab your AI tool opened to return to the connection request.
3. Verify that the app and return address match your request, then select **Allow access**.
4. Return to Antigravity and confirm that the server is connected. Keep verification codes out of chat.

## Use Flowbite as project context

Add the following to the [project instructions](https://antigravity.google/docs/rules/?tab=ide) in `AGENTS.md` at the root of your project. This tells Antigravity when to consult Flowbite so you can describe the feature you’re building without naming a block in every prompt.

{{< code id="code-antigravity-context" lang="text" file="AGENTS.md" icon="file" >}}
Consult Flowbite through MCP for layout and interaction patterns when editing UI.
Use the project’s theme and shared components in both light and dark mode.
Check responsive layouts and preserve existing form validation.
{{< /code >}}

## Review a design and its implementation

Describe what needs to change and which parts of the design you want to keep. Antigravity can consult Flowbite to check form spacing, typography and interaction states.

{{< prompt >}}
Update our sign-in form to match the registration page. Align the labels, inputs and buttons, and check error messages and focus styles in both themes.
{{< /prompt >}}

If you have a specific section in mind, include its title or link in your prompt. Here’s how to use [Social media login](/blocks/marketing/login/#social-media-login).

{{< prompt >}}
Use the Flowbite “Social media login” layout for the sign-in form. Keep our existing providers and validation messages.
{{< /prompt >}}

## Manage access

Open [MCP Settings](/dashboard/mcp-settings/) to see daily activity, check your remaining monthly allowance or revoke access for Antigravity. Your connected apps share **1,000 tool calls per month**.

If the server doesn’t appear, check the `serverUrl` field and reload the configuration.
