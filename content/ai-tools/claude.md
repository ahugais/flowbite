---
layout: docs
title: Claude Code MCP integration - Flowbite
linkTitle: Claude Code
description: Learn how to connect Claude Code to the Flowbite MCP server so it can use our Tailwind CSS components and layouts as a foundation for building responsive websites
group: ai-tools
toc: true
guide_steps: true
previous: Changelog
previousLink: getting-started/changelog/
next: Codex
nextLink: ai-tools/codex/
---

Connect [Claude Code](https://code.claude.com/docs/en/mcp) to Flowbite once and use the same UI patterns as you build new pages or update existing components. Claude can consult layouts and source code included in your Flowbite Pro account, then adapt them to the components in your project.

## Add Flowbite to Claude Code

1. Open a terminal in the project where you want to use Flowbite.
2. Run the command below. It registers Flowbite as a remote HTTP server for your current project.

   {{< code id="code-claude-connect" lang="bash" >}}
claude mcp add --transport http flowbite {{< param mcp_server_url >}}
{{< /code >}}

3. Start Claude Code with `claude`. If it’s already running, restart the session to pick up the new server.

## Sign in with Flowbite

1. Enter `/mcp`, select **flowbite** and choose **Authenticate**.
2. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fclaude%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fclaude%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab your AI tool opened to return to the connection request.
3. Review the app name and return address. If you recognize the request, choose **Allow access**.
4. Return to Claude Code and enter `/mcp` again. Check that Flowbite is connected and that `search_blocks` is available.

## Use Flowbite as project context

Add the following to the [project instructions](https://code.claude.com/docs/en/memory) in `CLAUDE.md` at the root of your project. This tells Claude Code when to consult Flowbite so you can describe the feature you’re building without naming a block in every prompt.

{{< code id="code-claude-context" lang="text" file="CLAUDE.md" icon="file" >}}
When changing the UI, consult Flowbite through MCP for relevant examples.
Use our existing components and theme for spacing, colors and typography.
Keep our form handlers and keyboard navigation intact.
{{< /code >}}

## Adapt a hero section

Ask Claude to make room for a search form on your homepage. It can use Flowbite to decide how to arrange the heading, field and button at different screen sizes.

{{< prompt >}}
Add our existing search form below the homepage heading. Keep the submit button next to the field on desktop and stack them on mobile. Show me the layout changes before editing the files.
{{< /prompt >}}

If you have a specific section in mind, include its title or link in your prompt. Here’s how to use [Hero section with search bar](/blocks/marketing/hero/#hero-section-with-search-bar).

{{< prompt >}}
Use the Flowbite “Hero section with search bar” as a reference. Keep our existing search handler and use local images.
{{< /prompt >}}

## Manage access

Open [MCP Settings](/dashboard/mcp-settings/) to see daily activity, check your remaining monthly allowance or revoke access for Claude Code. Your connected apps share **1,000 tool calls per month**.

If Claude cannot connect, run `claude mcp list` to check the URL. Open `/mcp` to authenticate again if the connection has expired.
