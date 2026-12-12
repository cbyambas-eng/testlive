# House rules

These rules apply to every change in this repo.

- React + Vite with plain CSS. All colors, spacing, radii, fonts and motion timings come from `src/tokens/tokens.css`. No hard-coded hex values or pixel sizes in components unless there is a comment explaining why.
- Each component has one job and lives in `src/components/Name.jsx` with its own `Name.css`. Class names follow the existing block__element pattern.
- Animate only transform and opacity. Every animation has a `prefers-reduced-motion` fallback.
- No leftover test pages, console.logs, commented-out code, unused imports, unused files or unused CSS.
- Before every commit, run `npm run lint` and `npm run build`. Both must pass with no errors and no new warnings.
- Keep each change small and focused on the prompt. Do not refactor unrelated code.
- End every task with a short summary: files added, changed and deleted, and anything you were unsure about.
