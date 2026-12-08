# Setup

Install Ecosphere for the app's framework, load the stylesheet once and build with the components. Use one package per app: `vue-ecosphere` or `react-ecosphere`, never both. Add no font or icon CDN links: Google Sans, Fraunces and RemixIcon ship in the package.

## Vue

```bash
npm install vue-ecosphere
```

Vue 3.5 or later is a peer dependency.

```ts
// main.ts
import { createApp } from "vue";
import Ecosphere from "vue-ecosphere";
import "vue-ecosphere/styles.css";
import App from "./App.vue";

createApp(App).use(Ecosphere).mount("#app");
// Options: app.use(Ecosphere, { components: false }) registers nothing (import per file);
//          app.use(Ecosphere, { prefix: "Ui" }) registers <UiButton>…
```

Import the stylesheet once, before your own CSS. Mount `<EcoToaster />` once near the app root. Add no font or icon CDN links: they ship in the package.

## React

```bash
npm install react-ecosphere
```

React 18.2 or 19 is a peer dependency. Import the stylesheet once and import components where you use them; there is no plugin to register.

```tsx
// main.tsx (Vite) — in Next.js, put the stylesheet import and the hosts in app/layout.tsx
import { createRoot } from "react-dom/client";
import "react-ecosphere/styles.css";
import { EcoConfirmHost, EcoToaster } from "react-ecosphere";
import App from "./App";

createRoot(document.getElementById("root")!).render(
	<>
		<App />
		<EcoToaster />
		<EcoConfirmHost />
	</>,
);
```

Every component renders on the server, and the bundle is marked `"use client"`, so Next.js Server Components can import components directly. Keep event handlers and state in client components, as usual. Add no font or icon CDN links.

## Theming

Override custom properties after the stylesheet, in one place:

```css
:root {
	--accent: #1d57a6; /* every accent state derives from the accent family tokens */
}
```

Keep the look as shipped unless the product owner asks for a theme.

**Dark theme:** every colour token has a dark value. Set `data-theme="dark"` on the root element for dark, or `data-theme="auto"` to follow the reader's system setting; no attribute stays light. Components need nothing else, because they paint only with tokens. Your own CSS follows too, as long as it uses tokens and no raw colours.

## Plain HTML

Load the stylesheet and write the classes the components render (each component's docs page on ecosphere.dev shows its markup):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vue-ecosphere@1/dist/ecosphere.css">
<button class="btn btn--primary" type="button"><i class="ri-add-line" aria-hidden="true"></i>New request</button>
```

Pin the exact version (`vue-ecosphere@1.0.1`) in production pages.

## Vue to React

The references, recipes and examples are written in Vue first. Each component file adds a **React** table with the exact React props (`import { EcoX } from "react-ecosphere"`), and the docs pages show React samples next to the Vue ones. Where a file has no React table, translate mechanically:

| vue-ecosphere | react-ecosphere |
| --- | --- |
| `v-model="x"` | `value={x} onChange={setX}` (the callback receives the value, not an event) |
| `v-model:open="open"` | `open={open} onOpenChange={setOpen}` |
| leaving a model unbound | `defaultValue` / `defaultOpen` (uncontrolled) |
| `@row-click="fn"` | `onRowClick={fn}`, same arguments |
| `:prop="x"` / `kebab-prop` | `prop={x}` / `camelProp` |
| default slot | `children` |
| `#footer` | `footer={<…/>}` |
| `#actions="{ item }"` | `renderActions={({ item }) => <…/>}` |
| `#cell-name="{ row }"` | `renderCell={{ name: ({ row }) => <…/> }}` |
| `class` / `style` / attributes | `className` / `style` / attributes, on the same root element |
| `useToast()`, `useConfirm()` | the same hooks with the same options |

Components that wrap a native control (buttons, links, text fields) forward `ref` to it in React.
