# Universal Card shell

`Card` provides the shared container only. Put each concrete card design in its own component and compose it inside `Card`, so the shell does not accumulate design-specific props.

```tsx
import { Card } from "@/assets/cards";

export function PlanCardDesign() {
  return (
    <Card as="article" variant="outlined" padding="lg" radius="md">
      {/* This design component owns its heading, price, details, and actions. */}
      <PlanDetails />
    </Card>
  );
}
```

Props:

- `as`: `div` (default), `article`, or `section`.
- `variant`: `plain`, `outlined` (default), or `elevated`.
- `padding`: `none`, `sm`, `md` (default), or `lg`.
- `radius`: `sm`, `md` (default), or `lg`.
- `className`, children, and standard HTML attributes are forwarded to the selected element.
