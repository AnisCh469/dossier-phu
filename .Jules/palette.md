## 2026-08-22 - Improve form accessibility and icon-only buttons
**Learning:** Icon-only buttons lack screen reader context, and form labels must be explicitly linked to inputs via `htmlFor` and `id` for full accessibility. Also, standard React components often require functions to be hoisted via `function` declarations rather than `const` arrow functions to avoid linting issues (like `no-use-before-define`) when called in `useEffect`.
**Action:** Always ensure form inputs have proper `id` attributes matching their `htmlFor` labels, and add descriptive, localized `aria-label` attributes to all icon-only buttons. Prefer standard `function` declarations for helper functions within React components to satisfy ESLint.

## 2024-05-24 - Accessible Custom File Inputs
**Learning:** Using `hidden` on file inputs makes them completely inaccessible to keyboards and screen readers.
**Action:** Use `sr-only` on the input element and apply `focus-within` utility classes to the wrapping label to maintain accessibility.
