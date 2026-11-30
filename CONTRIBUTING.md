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
3. Its registry item
4. A playground route showing variants and states

## Development

Requires Node 24 (see `.nvmrc`) and pnpm 10 (via `corepack enable`).

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm test        # Vitest
pnpm lint        # Biome check
pnpm lint:fix    # apply safe fixes and format
```

CI (`ci` and `pr-title` workflows) runs lint, typecheck and build on every PR and checks the PR title format. Run the same three commands locally before pushing.

A pre-commit hook (`simple-git-hooks` + `lint-staged`) runs Biome on staged files. It installs on `pnpm install`.

Layout:

- `packages/ui`: `@roop/ui`, components and `src/styles.css` (colors, radii, glass, motion)
- `apps/`: playground and docs, added in later PRs

## License

By contributing, you agree that your contributions are licensed under the [MIT License](./LICENSE).
