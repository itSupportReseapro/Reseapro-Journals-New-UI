# Form

Use the shared form shell from `@/assets/forms` while keeping feature-specific
fields, layout, and submit behavior in the component that owns the form:

```tsx
import { Form } from "@/assets/forms";

<Form className={styles.form} onSubmit={handleSubmit}>
  {/* Reusable fields and this form's submit button */}
</Form>
```

`Form` accepts the standard React form attributes, including `action`, `method`,
`role`, and `onSubmit`. Use it with the shared fields from `@/assets/textbox`.
