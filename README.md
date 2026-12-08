# byteshouse-ui

Shared design layer for Bytes-House sites and products.

| Import | What | For |
|---|---|---|
| `byteshouse-ui/tokens` | `--bh-*` CSS tokens on Radix Colors, light and `.dark` | any project |
| `byteshouse-ui/styles` | `.bh-btn`, `.bh-badge`, `.bh-card` classes | Astro and plain HTML |
| `byteshouse-ui/components.css` | visual layer of the React components, in `@layer components` | React apps |
| `byteshouse-ui` | React components on Radix primitives | React apps |

## React apps

```css
@import "tailwindcss";              /* if the app uses Tailwind: keep it first */
@import "byteshouse-ui/tokens";
@import "byteshouse-ui/components.css";
@import "./my-product-tokens.css";   /* the product's own look */
```

```tsx
import { Button, Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "byteshouse-ui";
```

Components: `Button` (with `asChild` and `loading`), `Label`, `Input`, `Textarea`,
`Select`, `Checkbox`, `RadioGroup` (and `RadioGroupCard`), `Switch`, `ToggleGroup`, `Collapsible`, `Progress`, `Tabs`, `Dialog`,
`AlertDialog`, `Popover`, `Tooltip`, `DropdownMenu`, plus `Card`, `Badge` and
`Typography`.

Rules:

- **The skeleton is Radix.** Every interactive component wraps a Radix
  primitive, which owns focus, keyboard and ARIA. Do not hand-build a select,
  checkbox, dialog or menu in a product: add it here.
- **A product changes the look through tokens only.** Override `--bh-color-*`,
  `--bh-radius-*`, `--bh-control-*` in the product stylesheet. The component
  CSS lives in `@layer components`, so a utility class still wins for one-off
  layout (`className="w-full"`).
- Components are client components (`'use client'`), ready for Next.js.

## Install

Production consumers pin a tag: `"byteshouse-ui": "github:Bytes-House/byteshouse-ui#v0.3.1"`.
Local development can use `file:../byteshouse-ui`. The package builds on install (`prepare`).
