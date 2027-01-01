# Contributing to roop

Thanks for helping. roop is early, so the process is deliberately small.

## Ground rules

- **One concern per PR.** Small PRs get reviewed and merged faster.
- **Conventional Commit titles.** Use `feat:`, `fix:`, `docs:`, `chore:`, `refactor:` or `test:`. PRs are squash-merged, so the title becomes the commit message.
- **Branch from `main`.** Use a short descriptive name such as `feat/button` or `docs/readme`.
- **Open an issue first** for anything large, such as a new component or an API change.

## Component PRs

Each component PR contains everything for that component:

1. The component in `packages/ui`
2. A Vitest test
3. Its registry item in `packages/ui/registry.json`
4. A playground page showing variants and states: a demo in `apps/playground/src/demos/<name>.tsx`, listed under its group in `apps/playground/src/pages.ts`, and its home-page card preview (a sketch and a live version) in `apps/playground/src/previews.tsx`

## Development

Requires Node 24 (see `.nvmrc`) and pnpm 10 (via `corepack enable`).

```bash
pnpm install
pnpm dev         # playground at http://localhost:5173
pnpm docs        # docs at http://localhost:5400
pnpm build
pnpm typecheck
pnpm test        # Vitest
pnpm lint        # Biome check + design-system rules (Oxlint with @shadcn/lint)
pnpm lint:fix    # apply Biome fixes and format, then run the design-system rules
```

CI (`ci` and `pr-title` workflows) runs lint, typecheck and build on every PR and checks the PR title format. Run the same three commands locally before pushing.

### Theme tokens

roop uses [shadcn's theme tokens](https://ui.shadcn.com/docs/theming) (`background`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `chart-*`, `sidebar-*` and `radius`) and the tokens [tweakcn](https://tweakcn.com) themes add (`font-*`, `shadow-*`, `tracking-*` and `spacing`), so shadcn presets and tweakcn themes re-skin roop components. A preset's style and icons don't carry over: they live in shadcn's component files. roop's default look is shadcn preset `b1Z6B4ZQQ`. It lives in the values in `theme`, not in roop's own token names.

- Use a shadcn token whenever one fits. A Card uses `bg-card`, a Popover uses `bg-popover`.
- Add a roop token only for something shadcn has no token for (today that's motion, `--duration-*` and `--motion-ease-*`, and the hairline on surfaces, `--edge`, used through `shadow-edge`, `shadow-edge-md` and `shadow-edge-lg`). Give it a value in `styles.css`, and the registry test will check that `theme` stays in sync.
- Only surfaces that hold content, like Card, Dialog, Popover and Menu, take the `--edge` hairline. Controls you click or type in, like Button, Input and Select, get a plain border and `shadow-xs`, so they match when they sit side by side.
- Style with utilities that read a token, so a theme can change them: `font-sans`, `shadow-xs`, `tracking-tight`, and spacing utilities like `p-4` or `h-9`, which follow `--spacing`. `@shadcn/lint` blocks palette colors and arbitrary values. `registry.test.ts` also blocks `white` and `black`.
- Check a change against other themes with the playground's theme switcher. It offers roop's default, a few shadcn presets and tweakcn themes, and loads any tweakcn theme by name. `pnpm --filter playground themes:sync` refreshes the saved themes from `apps/playground/scripts/sync-themes.mjs`.
- Use the radius scale (`rounded-xs` to `rounded-4xl`). It's calculated from `--radius`, so changing one value reshapes every component. `rounded-sm` to `rounded-4xl` are shadcn's scale. roop adds `radius-xs` (`--radius * 0.25`, 3px by default) for small controls like Checkbox, where `rounded-sm` would look round. A component that uses it gets the token on install, through its `theme` dependency, if the project doesn't define it yet.

### Focus rings and clipping

Every focus ring is a thin solid line in `ring` with a soft 3px ring around it. A part with a border turns it to `border-ring`; a part without one draws an `outline-1` in `ring`, which takes no room. Keep the solid line, since the soft ring alone is too faint to see.

A focus ring is drawn 3px outside its control, and any ancestor with `overflow` other than `visible` cuts it off. Never let that happen:

- A part that scrolls or clips and can hold a control needs at least 4px of padding on every side, even where the design wants none. Take the space back with a matching negative margin, like Dialog Body's `-my-1 py-1`.
- A part that clips only for an animation should stop clipping when it ends, like `panel-clip` on Collapsible and Accordion panels.
- When a control fills a clipping container edge to edge, draw its ring inside with `ring-inset`, like Tree and Waterfall.
- Check it by tabbing to the first and last control in the container, with the control touching each edge.

### Design-system rules

`.oxlintrc.json` runs [`@shadcn/lint`](https://github.com/shadcn-ui/lint) through Oxlint. Biome still handles formatting and general linting. The rules keep components on roop's tokens: no raw palette colors, no arbitrary values, no inline styles, no classes Tailwind can't generate, and no dynamically built class names. Apps may only add layout classes to roop components. `no-restyle` is off inside `packages/ui`, because that's where styling lives. If a rule blocks you, add a token or a variant instead of an exception.

A pre-commit hook (`simple-git-hooks` + `lint-staged`) runs Biome and the design-system rules on staged files. It installs on `pnpm install`.

### Testing

Component tests use Testing Library with helpers from [`@ui-sdk/core/testing`](https://ui-sdk.dev/docs/core/testing):

- For a widget with an ARIA pattern (menu, tabs, dialog, switch, checkbox…), assert it with `checkPattern(element, "<pattern>")`.
- When a popup or animation lands a moment after an event, wait with `await act(settle)` before asserting.

`src/test/setup.ts` fixes the platform to `other`, so shortcut labels read `Ctrl`. It also stubs the popover and animation APIs that jsdom lacks. The stubs let popups mount but don't run native popup or animation behavior, so check those in a browser.

### Registry

`packages/ui/registry.json` lists every item roop ships. `pnpm build` writes the installable JSON to `packages/ui/dist/r`.

- Components import other roop files through `#/` (for example `#/lib/utils`), never with relative paths. Inside the repo `#/` maps to `src`. On install, shadcn rewrites it to the user's own aliases. Relative imports would be copied as-is and break.
- Point `registryDependencies` at full URLs (`https://roop.dev/r/<name>.json`). Bare names resolve to shadcn's own registry.
- The `theme` item mirrors `src/styles.css`. Change both together. `src/registry.test.ts` fails when they drift, when a file imports a package its item doesn't list, or when a file uses a relative import.

Layout:

- `packages/ui`: `@roop/ui`, components and `src/styles.css` (colors, radii, fonts, shadows, letter-spacing, spacing, motion)
- `apps/playground`: imports `@roop/ui` and shows each component on its own page (`#/<name>`), listed by group as cards on the home page
- `apps/docs`: the documentation site (Next.js + Fumadocs), built with `@roop/ui`. Pages are MDX in `apps/docs/content/docs`

## License

By contributing, you agree that your contributions are licensed under the [MIT License](./LICENSE).
