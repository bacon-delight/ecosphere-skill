# Using React

Group: Get started · Docs: https://ecosphere.dev/docs/guide/react

react-ecosphere is the same design system for React 18.2 and 19: the same 97 components, the same props and the same markup, styled by the same stylesheet. This page explains how the Vue API you see on other pages maps to React props.

## Examples

### From the Vue API to React

The translation is mechanical, and the API tables on each page already apply it when React is selected.

| vue | react |
| --- | --- |
| v-model="x" | value={x} onChange={setX}  (the callback receives the value) |
| v-model:open="open" | open={open} onOpenChange={setOpen} |
| a model that also works unbound | defaultValue / defaultOpen for uncontrolled use |
| @row-click="fn" | onRowClick={fn}  (same arguments) |
| default slot | children |
| #footer | footer={<…/>} |
| #actions="{ item }" | renderActions={({ item }) => <…/>} |
| #cell-name="{ row }" | renderCell={{ name: ({ row }) => <…/> }} |
| class / style / attributes | className / style / attributes, on the same element |
| useToast(), useConfirm() | the same hooks, with the same options |

### Models, events and slots

The same field and dialog in both packages. A controlled prop always comes with its change callback; leave both out and pass defaultOpen or defaultValue to let the component keep its own state.

Vue:

```vue
<EcoTextField v-model="email" label="Email" required />
<EcoDialog v-model:open="open" title="Delete invoice?" danger>
  This cannot be undone.
  <template #footer>
    <EcoButton @click="open = false">Cancel</EcoButton>
  </template>
</EcoDialog>
```

React:

```tsx
<EcoTextField value={email} onChange={setEmail} label="Email" required />
<EcoDialog
  open={open}
  onOpenChange={setOpen}
  title="Delete invoice?"
  danger
  footer={<EcoButton onClick={() => setOpen(false)}>Cancel</EcoButton>}
>
  This cannot be undone.
</EcoDialog>
```

### Next.js and other server renderers

Every component renders on the server, and the bundle is marked "use client", so you can import components straight into Server Components. Overlays (dialogs, drawers, toasts, menus, tooltips) mount into document.body after hydration.

```ts
// app/layout.tsx (Next.js App Router)
import "react-ecosphere/styles.css";
import { EcoConfirmHost, EcoToaster } from "react-ecosphere";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <EcoToaster />
        <EcoConfirmHost />
      </body>
    </html>
  );
}
```

### Refs

Components built on a native control (buttons, links, text, number, email, phone and search fields, textareas, checkboxes, switches, and the date and time pickers) forward their ref to it, so focus and measuring work as they would on the element. The other components take no ref.

```ts
const input = useRef<HTMLInputElement>(null);

<EcoTextField ref={input} value={name} onChange={setName} label="Name" />
<EcoButton onClick={() => input.current?.focus()}>Edit name</EcoButton>
```
