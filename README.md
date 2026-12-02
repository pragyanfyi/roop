<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/wordmark-white.svg">
    <img src="brand/wordmark-black.svg" alt="roop" height="64">
  </picture>
</p>

# roop

A React UI library, distributed as a [shadcn](https://ui.shadcn.com) registry.

> **Status: early.** Nothing is published yet. This repo is being built in the open, one PR at a time.

## What roop is

- **Copy-paste components.** You own the code. Install what you need, skip what you don't.
- **Light and dark built in.** Neutral colors, calm motion and a single radius scale you can tune.
- **Built on solid primitives.** Accessible, headless behavior underneath, roop's look on top.
- **Agent-friendly.** Ships a skill so coding agents use roop correctly.

## Planned usage

```bash
# once per project: roop's colors, radius and motion tokens
npx shadcn add https://roop.dev/r/theme.json

# then any component
npx shadcn add https://roop.dev/r/button.json
```

roop uses shadcn's theme tokens, so your existing shadcn theme or preset (colors, radius) styles roop components too. Components only add theme tokens your project is missing. Add `theme` itself to switch your project to roop's look.

The URL is a placeholder and will change once the registry is live.

## Roadmap

1. **Foundation**: repo, tooling, CI, brand
2. **Library**: styles, components, registry, skill
3. **Docs**: a documentation site built entirely with roop

## License

[MIT](./LICENSE)
