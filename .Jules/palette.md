## 2026-08-22 - Improve form accessibility and icon-only buttons
**Learning:** Icon-only buttons lack screen reader context, and form labels must be explicitly linked to inputs via `htmlFor` and `id` for full accessibility. Also, standard React components often require functions to be hoisted via `function` declarations rather than `const` arrow functions to avoid linting issues (like `no-use-before-define`) when called in `useEffect`.
**Action:** Always ensure form inputs have proper `id` attributes matching their `htmlFor` labels, and add descriptive, localized `aria-label` attributes to all icon-only buttons. Prefer standard `function` declarations for helper functions within React components to satisfy ESLint.

## 2026-09-02 - Improve Custom File Input Accessibility
**Learning:** Custom file inputs styled by wrapping a hidden `<input type="file">` in a `<label>` are inaccessible via keyboard if the input uses `display: none` (e.g., Tailwind's `hidden` class), removing it from the accessibility tree.
**Action:** Always use `sr-only` instead of `hidden` on the `<input>` element, and apply `focus-within:ring-2` utility classes on the parent `<label>` to make the keyboard focus visible while maintaining the custom design.
