## 2026-08-22 - Improve form accessibility and icon-only buttons
**Learning:** Icon-only buttons lack screen reader context, and form labels must be explicitly linked to inputs via `htmlFor` and `id` for full accessibility. Also, standard React components often require functions to be hoisted via `function` declarations rather than `const` arrow functions to avoid linting issues (like `no-use-before-define`) when called in `useEffect`.
**Action:** Always ensure form inputs have proper `id` attributes matching their `htmlFor` labels, and add descriptive, localized `aria-label` attributes to all icon-only buttons. Prefer standard `function` declarations for helper functions within React components to satisfy ESLint.

## 2024-05-19 - Accessible Custom File Inputs
**Learning:** Using `className="hidden"` on file inputs wrapped in styled labels removes them from the accessibility tree, making them completely inaccessible to keyboard users (no focus state) and screen readers.
**Action:** Replace `hidden` with `sr-only` (screen-reader only) on the file input, and add `focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-1` (or equivalent design system colors) to the wrapping `<label>`. This allows the hidden input to receive focus and visibly highlights the styled label.
