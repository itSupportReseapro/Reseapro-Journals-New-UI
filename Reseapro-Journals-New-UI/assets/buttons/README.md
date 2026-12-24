# Button components

Import the four button families from `@/assets/buttons`:

```tsx
import {
  IconButton,
  PrimaryButton,
  SecondaryButton,
  TertiaryButton,
} from "@/assets/buttons";

<IconButton label="Search" size="md" />
<TertiaryButton size="md">Button Text</TertiaryButton>
<SecondaryButton size="md">Login / Register</SecondaryButton>
<PrimaryButton size="md">Login / Register</PrimaryButton>
```

Each accepts standard button attributes plus `size="sm" | "md" | "lg"`, `disabled`, and `loading`. Loading disables the button and displays a spinner.

All button SVG icons are stored in `assets/icons/button-icon/` and are imported by the relevant button family component.

Tertiary, Secondary, and Primary buttons also accept optional `leftIcon` and `rightIcon` props. Pass any React node, such as an image or inline icon component. The existing family icon stays as the default where one is shown; pass `null` to remove it.

Each of those families also has independent `left-icon.tsx` and `right-icon.tsx` files. The exported helpers (`TertiaryLeftIcon`, `TertiaryRightIcon`, and corresponding Secondary and Primary names) can be passed to the icon props or used separately. Their SVG sources remain centralized in `assets/icons/button-icon/`.

```tsx
import Image from "next/image";
import AdvancedSearchIcon from "@/assets/icons/button-icon/advanced-search.svg";
import ArrowRightIcon from "@/assets/icons/button-icon/arrow-right.svg";

<SecondaryButton
  leftIcon={<Image src={AdvancedSearchIcon} alt="" />}
  rightIcon={<Image src={ArrowRightIcon} alt="" />}
>
  Advance Search
</SecondaryButton>
```
