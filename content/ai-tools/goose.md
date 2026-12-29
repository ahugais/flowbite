---
layout: docs
title: Goose MCP integration - Flowbite
linkTitle: Goose
description: Add Flowbite as a remote extension in Goose to bring UI examples and responsive Tailwind CSS patterns into a coding session with your application files
group: ai-tools
toc: true
guide_steps: true
previous: Amp
previousLink: ai-tools/amp/
next: Lovable
nextLink: ai-tools/lovable/
---

[Goose extensions](https://goose-docs.ai/docs/getting-started/using-extensions/) give your agent access to tools while it works on a task. Add Flowbite to find useful layout patterns and compare the source with your project.

## Add the Flowbite extension

1. Run `goose configure` in your terminal. Select **Add Extension** and choose **Remote Extension (Streamable HTTP)**.
2. Use `flowbite` as the extension name and supply the endpoint when prompted.

   {{< code id="code-goose-server" lang="text" file="Server URL" icon="file" >}}
{{< param mcp_server_url >}}
{{< /code >}}

3. Finish the prompts without adding custom headers. Enable the extension and start `goose session`. Follow the OAuth prompt when Goose connects.

## Sign in with Flowbite

1. [Sign in to Flowbite](/login/?next=%2Fdocs%2Fai-tools%2Fgoose%2F%23sign-in-with-flowbite) or [create an account](/register/?next=%2Fdocs%2Fai-tools%2Fgoose%2F%23sign-in-with-flowbite). Complete sign-in in the browser tab opened by Goose.
2. Check the app name and return address. If you recognize the request, select **Allow access**.
3. In your session, ask Goose to find an example of a product grid using the Flowbite extension. Confirm the search completes before requesting any files.

## Use Flowbite as project context

Start Goose in your project directory so you can point it to your templates. Describe what should stay consistent across the different sizes of your UI.

{{< prompt >}}
Compare our product grid with Flowbite’s e-commerce layouts. Preserve product links, prices and image aspect ratios. Keep the buttons aligned when a title spans three lines.
{{< /prompt >}}

## Manage access

If the browser cannot return to Goose, check that the terminal and browser are running on the same machine. The CLI uses a local callback during authorization.

Open [MCP Settings](/dashboard/mcp-settings/) to review tool calls or revoke access. Your connected apps share the [monthly allowance](/docs/getting-started/mcp/#usage-limits) for your Flowbite account.
