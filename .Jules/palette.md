## 2026-08-22 - Improve form accessibility and icon-only buttons
**Learning:** Icon-only buttons lack screen reader context, and form labels must be explicitly linked to inputs via `htmlFor` and `id` for full accessibility. Also, standard React components often require functions to be hoisted via `function` declarations rather than `const` arrow functions to avoid linting issues (like `no-use-before-define`) when called in `useEffect`.
**Action:** Always ensure form inputs have proper `id` attributes matching their `htmlFor` labels, and add descriptive, localized `aria-label` attributes to all icon-only buttons. Prefer standard `function` declarations for helper functions within React components to satisfy ESLint.

## 2024-09-03 - Accessible custom file inputs
**Learning:** Using `display: none` or Tailwind's `hidden` class on `<input type="file">` removes the element from the accessibility tree, making it impossible for keyboard users to navigate to it or trigger it.
**Action:** Always use the `sr-only` class on custom file inputs to hide them visually while preserving their accessibility, and apply `focus-within` utility classes (e.g., `focus-within:ring-2`) to the wrapping `<label>` to ensure focus changes are visually apparent to keyboard users.
