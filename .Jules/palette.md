## 2026-08-22 - Improve form accessibility and icon-only buttons
**Learning:** Icon-only buttons lack screen reader context, and form labels must be explicitly linked to inputs via `htmlFor` and `id` for full accessibility. Also, standard React components often require functions to be hoisted via `function` declarations rather than `const` arrow functions to avoid linting issues (like `no-use-before-define`) when called in `useEffect`.
**Action:** Always ensure form inputs have proper `id` attributes matching their `htmlFor` labels, and add descriptive, localized `aria-label` attributes to all icon-only buttons. Prefer standard `function` declarations for helper functions within React components to satisfy ESLint.

## 2025-09-05 - Custom File Input Accessibility
**Learning:** Using `display: none` or Tailwind's `hidden` on file inputs hides them from screen readers and prevents keyboard focus. When creating custom styled file inputs by wrapping them in a `<label>`, the input needs to remain accessible.
**Action:** Use `sr-only` on the `<input type="file">` element so it remains focusable. Add `focus-within` utility classes (e.g., `focus-within:ring-2`) to the wrapping `<label>` so that a visible focus indicator is displayed when the hidden input receives keyboard focus via the Tab key.
