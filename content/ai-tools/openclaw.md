---
layout: docs
title: OpenClaw MCP integration - Flowbite
linkTitle: OpenClaw
description: Learn how to use Flowbite with OpenClaw to plan responsive interfaces, review design decisions and give your agent access to the UI patterns covered by your account
group: ai-tools
toc: true
guide_steps: true
previous: Hermes
previousLink: ai-tools/hermes/
next: Eve
nextLink: ai-tools/eve/
---

Configure a remote server in [OpenClaw](https://docs.openclaw.ai/cli/mcp/transports) and use it in a private agent session. This works well when you want an agent to check a UI decision before you start implementing it.

## Configure the OpenClaw connection

1. Use the OpenClaw profile for your own projects. Check which agents and chat channels can use its tools before connecting your Flowbite account.
2. Set the transport to Streamable HTTP and start the browser login for `flowbite`.

   {{< code id="code-openclaw-server" lang="bash" >}}
openclaw mcp set flowbite '{"url":"{{< param mcp_server_url >}}","transport":"streamable-http","auth":"oauth","oauth":{"scope":"flowbite:read"}}'
openclaw mcp login flowbite
{{< /code >}}

3. Follow the sign-in link on the machine running the command. Keep the login process open so it can receive the browser response.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fopenclaw%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fopenclaw%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by OpenClaw.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. Open a private session with the configured agent and ask it to use `search_blocks` to find a contact form. Check that the reply contains Flowbite block titles.

## Use Flowbite as project context

Keep instructions about UI work with the agent that handles your project. Describe who uses the screen, what data is available and the devices you need to support.

{{< prompt >}}
Check our help center against Flowbite contact layouts. Propose a search field and topic list that work on a phone. Keep our support form and tell me where it should appear when the search has no matches.
{{< /prompt >}}

## Manage access

For a shared agent, keep private source and download links out of group channels. Use a separate, personal connection for licensed work.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
