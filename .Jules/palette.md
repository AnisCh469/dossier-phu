## 2026-08-22 - Improve form accessibility and icon-only buttons
**Learning:** Icon-only buttons lack screen reader context, and form labels must be explicitly linked to inputs via `htmlFor` and `id` for full accessibility. Also, standard React components often require functions to be hoisted via `function` declarations rather than `const` arrow functions to avoid linting issues (like `no-use-before-define`) when called in `useEffect`.
**Action:** Always ensure form inputs have proper `id` attributes matching their `htmlFor` labels, and add descriptive, localized `aria-label` attributes to all icon-only buttons. Prefer standard `function` declarations for helper functions within React components to satisfy ESLint.
## $(date +%Y-%m-%d) - Custom File Input Accessibility
**Learning:** Custom file inputs using a `<label>` wrapping a `<input type="file">` should not use `display: none` (`hidden` in Tailwind) as this removes them from the tab order and hides them from screen readers.
**Action:** Use `sr-only` on the `<input>` element instead, and use `focus-within:ring-*` classes on the wrapping `<label>` to ensure keyboard focus is visually indicated.
