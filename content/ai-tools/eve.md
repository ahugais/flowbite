---
layout: docs
title: Eve MCP integration - Flowbite
linkTitle: Eve
description: Learn how to give a Vercel Eve agent access to Flowbite UI patterns through an authenticated MCP connection and keep each user’s licensed resources separate
group: ai-tools
toc: true
guide_steps: true
previous: OpenClaw
previousLink: ai-tools/openclaw/
next: Mistral
nextLink: ai-tools/mistral/
---

[Eve on Vercel](https://vercel.com/docs/mcp/agents/eve) loads MCP connections from your agent project. Use a separate authorization for each person who asks the agent for UI guidance. This setup requires an authenticated Eve channel and a Vercel Connect connector that supports the Flowbite endpoint.

## Prepare the connection in Eve

1. Open your Eve project and follow the [Vercel Connect setup](https://vercel.com/docs/connect/frameworks/eve) to link it to your Vercel project. Check that the channel identifies the signed-in user.
2. Use the following URL for your team’s Flowbite MCP connector. Confirm the connector supports browser OAuth and has an [approved callback](/docs/getting-started/mcp/#browser-sign-in-for-hosted-tools).

   {{< code id="code-eve-server" lang="text" file="Server URL" icon="file" >}}
{{< param mcp_server_url >}}
{{< /code >}}

3. Attach the connector to the project. Copy its UID and replace `YOUR_CONNECTOR_UID` in the file below. If you don’t have a compatible connector, use the [project notes workflow](#use-project-notes) instead.

{{< code id="code-eve-connection" lang="typescript" file="agent/connections/flowbite.ts" icon="file" >}}
import { connect } from '@vercel/connect/eve'
import { defineMcpClientConnection } from 'eve/connections'

export default defineMcpClientConnection({
  url: '{{< param mcp_server_url >}}',
  description: 'Find Flowbite UI patterns for the current project.',
  auth: connect({ connector: 'YOUR_CONNECTOR_UID', autoProvision: false }),
})
{{< /code >}}

The filename gives the connection its name. Keep the default per-user authorization and restart the agent after you add the file.

## Sign in with Flowbite

In a private, authenticated Eve session, ask the agent to find a Flowbite example with `search_blocks`. Open the authorization prompt for your own account.

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Feve%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Feve%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Eve.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Return to the session and confirm Eve can complete the original search. Other users should receive their own sign-in requests.

## Use Flowbite as project context

In `agent/instructions.md`, describe the pages your agent works on and when to consult Flowbite. Ask Eve to return design decisions in shared conversations and keep licensed source in authorized projects.

{{< prompt >}}
Use Flowbite to plan the onboarding screen for our team dashboard. Describe the sequence of fields, the mobile layout and the validation states. Leave the invitation logic unchanged.
{{< /prompt >}}

## Use project notes

If your team cannot attach a connector, sign in through [Codex](/docs/ai-tools/codex/) or [OpenCode](/docs/ai-tools/opencode/) and ask for a short summary of the layout decisions. Review the notes and add them to `agent/instructions.md`. This gives Eve a static reference. Live tool calls still require a configured connection.

## Manage access

Check that the UID belongs to the project running Eve if the connection is unavailable. Never put a personal access token or a private download link in the agent instructions.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
