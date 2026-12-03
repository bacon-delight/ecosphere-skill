# Getting started

Group: Get started · Docs: https://ecosphere.dev/docs/guide/getting-started

Ecosphere is blue on cool slate: one accent family, quiet surfaces, and figures that never shift. Install the package, load the stylesheet once, and build with the components.

## Examples

### Install

Vue 3.5 or later is a peer dependency. The fonts (Google Sans, Fraunces) and the RemixIcon set ship inside the package: no CDN links to add.

```bash
npm install vue-ecosphere
```

### Register the plugin

The plugin registers every component as Eco… (EcoButton, EcoTextField…). The stylesheet is a separate import so you control where it lands in your CSS order.

```ts
// main.ts
import { createApp } from "vue";
import Ecosphere from "vue-ecosphere";
import "vue-ecosphere/styles.css";
import App from "./App.vue";

createApp(App).use(Ecosphere).mount("#app");
```

### Import per component

Prefer tree-shaking? Turn off global registration and import components where you use them.

```ts
// Register nothing globally and import what you use
app.use(Ecosphere, { components: false });

// SomePage.vue
import { EcoButton, EcoTextField } from "vue-ecosphere";
```

### Use the classes without Vue

Every component is plain HTML with BEM classes on design tokens. The Vue components render exactly that markup, so the stylesheet works on its own in any stack.

```html
<!-- Any framework, or none: the classes are the system -->
<link rel="stylesheet" href="node_modules/vue-ecosphere/dist/ecosphere.css">

<button class="btn btn--primary" type="button">
  <i class="ri-add-line" aria-hidden="true"></i>New request
</button>
```
