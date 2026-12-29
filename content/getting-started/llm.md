---
layout: docs
title: Tailwind CSS AI and LLM - Flowbite
description: Find public Flowbite guides and free UI blocks for AI coding tools, read individual pages in Markdown, and connect your account through MCP.
group: getting-started
toc: true

previous: MCP Server
previousLink: getting-started/mcp/
next: License
nextLink: getting-started/license/
---

Use Flowbite’s public Markdown guides to give your AI coding tool context about Tailwind CSS, Flowbite components and their JavaScript APIs. Start with one guide and load more examples as needed.

## API routes for LLMs

- [llms.txt](https://flowbite.com/llms.txt) lists public documentation and individual free blocks. Use the section links to find a relevant example.
- [llms-full.txt](https://flowbite.com/llms-full.txt) combines the public documentation for tools that can process a larger file.
- [Documentation index](https://flowbite.com/docs/llms.txt) groups the guides by the categories in the docs sidebar.

## Markdown files

Add `index.md` to the end of a documentation URL to get a single page in Markdown. For example, [Accordion](https://flowbite.com/docs/components/accordion/index.md) includes the markup, interaction options and JavaScript for that component. [Angular](https://flowbite.com/docs/getting-started/angular/index.md) explains how to set up a project.

## Implementation examples

Load the public index from your application and use its links to choose a single guide.

{{< code id="code-llm-index" lang="javascript" file="app.js" icon="file" >}}
async function readFlowbiteIndex() {
    const response = await fetch('https://flowbite.com/llms.txt');
    if (!response.ok) throw new Error('Unable to load the Flowbite index');
    return response.text();
}
{{< /code >}}

Try the [forms guide](https://flowbite.com/docs/forms/input-field/index.md) in a conversation with your coding tool.

{{< prompt >}}
Read https://flowbite.com/docs/forms/input-field/index.md and build an email field with a visible label, helper text and an accessible error state.
{{< /prompt >}}

## Flowbite AI

Use [UI SDK](/docs/getting-started/ui-sdk/) to expose component actions to agents. Choose your editor, coding agent or chat app from the [MCP integration guides](/docs/getting-started/mcp/#integration-guides) to connect through your Flowbite account.

## Using public and licensed content

Public AI tools and crawlers may use only the [open-source components](/docs/getting-started/license/) and individual blocks explicitly marked **Free**, subject to their licenses. Free and Pro examples can appear on the same page.

Scraping, decrypting or reconstructing protected source from Pro previews is strictly forbidden. Only use licensed resources through authorized access and within the [Flowbite Pro license](/license/). Keep private source, account credentials and download links out of public indexes and training data.
