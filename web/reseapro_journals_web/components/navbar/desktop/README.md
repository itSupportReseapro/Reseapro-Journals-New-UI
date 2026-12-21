# Navbar

`Navbar` is mounted in `app/layout.tsx`. It shows the inactive header by default; clicking Search opens the search row and marks Search active. Clicking Search again or the close icon closes the row.

Navigation is data-driven. Pass API results as `navigationItems` when they are available:

```tsx
<Navbar
  navigationItems={[
    { id: "about", label: "About", href: "/about" },
    {
      id: "journals",
      label: "Journals",
      children: [{ label: "Browse journals", href: "/journals" }],
    },
  ]}
/>
```

Until then, the component displays the About, Services, Journals, and Blogs positions from the reference. Use `loginHref`, `submitHref`, and `advanceSearchHref` to connect the action buttons to app routes. `onSearch` can receive the entered query; without it, the search form submits `q` to `/search`.

The root layout mounts the desktop `Navbar` and the separate `MobileNavbar`; their stylesheets control which is visible at each viewport width. The desktop component exports the shared navigation defaults, and both components accept `NavbarProps`. The navbar uses the supplied `RJ-LOGO.svg`, login icon, dropdown arrow, and submit arrow from `assets/branding/navbar/` and `assets/icons/navbar-icon/`. Vertical separators use the reusable `VerticalDivider` from `@/assets/dividers`; account, submit, search, and advance-search controls reuse `assets/buttons` and `assets/textbox`.
