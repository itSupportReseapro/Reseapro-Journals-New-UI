# Input field

Import the reusable field from `@/assets/textbox`:

```tsx
import { InputField } from "@/assets/textbox";

<InputField
  label="Email address"
  type="email"
  placeholder="Enter your email address"
  status="error"
  statusMessage="Enter a valid email address."
/>
```

Supported statuses are `default`, `error`, `success`, and `loading`. Native `disabled` and `readOnly` props are supported. Hover and focus styles respond to pointer and keyboard interaction; `previewState="hover" | "focused"` is available for visual state galleries. Use `helperText` for neutral guidance and `statusMessage` for status-specific feedback.

The showcase at `/buttons` renders the nine states from the reference. Status icons are in `assets/icons/textbox-icon/`.
