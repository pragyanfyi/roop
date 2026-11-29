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

Setup instructions arrive with the monorepo scaffold. Until then this repo has no code to run.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](./LICENSE).
