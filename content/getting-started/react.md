---
layout: docs
title: Tailwind CSS React - Flowbite
description: Learn how to install Tailwind CSS with Flowbite for your React project and start developing modern web applications using interactive elements based on utility classes
group: getting-started
toc: true
requires_react: true

previous: MCP UI
previousLink: getting-started/mcp-ui/
next: Next.js
nextLink: getting-started/next-js/
---

Use Flowbite with [React](https://react.dev/) by copying a JSX example into your app or by installing the [Flowbite React](https://flowbite-react.com/) component library.

## Copy JSX

Start with [React buttons](/docs/react/components/buttons/), a [React timeline](/docs/react/components/timeline/) or a complete [React block](/blocks/react/). Each example exports a React component that you can edit directly. These examples use Tailwind CSS v4 and the core Flowbite v5 package.

Install Flowbite in your React project with [Tailwind CSS](/docs/getting-started/quickstart/) configured.

{{< code id="jsx-install" lang="bash" >}}
npm install flowbite@5
{{< /code >}}

Add the theme and plugin to your Tailwind stylesheet. For a stylesheet in `src/`, the path to Flowbite is relative to that directory.

{{< code id="jsx-tailwind" lang="css" icon="file" file="src/index.css" >}}
@import "tailwindcss";
@import "flowbite/src/themes/themes";
@plugin "flowbite/plugin";
@source "../node_modules/flowbite";
@custom-variant dark (&:where(.dark, .dark *));
{{< /code >}}

Save the JSX as `src/Example.jsx`. Import the default export to use it in your app.

{{< code id="jsx-usage" lang="jsx" icon="file" file="src/App.jsx" >}}
import Example from './Example.jsx'

export default function App() {
  return <Example />
}
{{< /code >}}

Set `data-theme="modern"` on the `<html>` element and add the `dark` class there for dark mode. Interactive examples load Flowbite after React mounts the component. Keep their client directive and effect when copying the code. For a block with images, download its ZIP and put the included assets in your public folder.

## Getting started

You can easily install or add Flowbite React to an existing project with our new CLI toolkit.

## Create a React project

Use our project creation CLI to scaffold a new application with Flowbite React already configured:

{{< code lang="bash" >}}
npx create-flowbite-react@latest
{{< /code >}}

This will create a new project with React, Flowbite, and Tailwind CSS (v4) ready to use.

## Add to existing project

For existing projects, use the Flowbite React CLI to set up and configure everything automatically:

{{< code lang="bash" >}}
npx flowbite-react@latest init
{{< /code >}}

This will add Flowbite React and configure Tailwind CSS to an existing React project.

## Integration Guides

Flowbite React is a UI component library that can be integrated with many other technologies and libraries such as Next.js, Astro, Gatsby, Laravel, Remix and more.

Check out [this page](https://flowbite-react.com/docs/getting-started/quickstart) to learn how to get started with each integration.

## React components

Flowbite React offers a wide variety of UI components such as buttons, dropdowns, modals, datepickers, and more that you can plug and play into your application. Check out the [Flowbite React docs](https://flowbite-react.com/docs/components/button) for more details.

## Theme customization

Flowbite React offers an advanced system of customizing your components and templates using the new [theming engine](https://flowbite-react.com/docs/customize/theme). You can style components by directly using the `className` attribute of the component, but also by passing a theme object to the `<ThemeProvider>` component.

For example, here is a simple way you can update a button component:

{{< code lang="javascript" file="app.jsx" icon="file" >}}
import { Button } from "flowbite-react";

function App() {
  return <Button className="bg-red-500 hover:bg-red-600">Custom Button</Button>;
}
{{< /code >}}

Additionally, you can also use the `createTheme` helper to create a theme object that you can then pass on to the `<ThemeProvider>` component with which you can style subcomponents too:

{{< code lang="javascript" file="app.jsx" icon="file" >}}
import { Button, createTheme, ThemeProvider } from "flowbite-react";

const customTheme = createTheme({
  button: {
    color: {
      primary: "bg-red-500 hover:bg-red-600",
      secondary: "bg-blue-500 hover:bg-blue-600",
    },
    size: {
      lg: "px-6 py-3 text-lg",
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={customTheme}>
      <Button color="primary">Red Button</Button>
      <Button color="secondary" size="lg">
        Large Blue Button
      </Button>
    </ThemeProvider>
  );
}
{{< /code >}}

## Storybook

Flowbite React also has a [Storybook](https://storybook.flowbite-react.com/) version which you can use to preview and test components in isolation.

## Open-source community

The Flowbite React UI library is an open-source project under the MIT license. You can access the source code on [GitHub](https://github.com/themesberg/flowbite-react) and collaborate with our community of developers to contribute to its growth.

## Support development

If you’d like to support our open-source work, you can explore the [pro version](https://flowbite.com/pro/) of Flowbite, which offers 400+ components and templates, a Figma design system, an admin dashboard, and more.
