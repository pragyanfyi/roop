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

### Themes

roop uses shadcn's theme tokens, so any shadcn preset or [tweakcn](https://tweakcn.com) theme styles roop components too, including colors, radius, fonts, shadows, letter-spacing and spacing. Use whichever one you like:

```bash
# roop's default: shadcn preset bdvw9IJe (zinc, Geist, 0.625rem radius)
npx shadcn add https://roop.dev/r/theme.json

# any shadcn preset, from ui.shadcn.com/create
npx shadcn apply --preset <code>

# any tweakcn theme
npx shadcn add https://tweakcn.com/r/themes/<name>.json
```

Whichever you apply last wins. Installing a roop component never overwrites your theme. It only adds the tokens your project is missing, such as roop's motion tokens.

The URL is a placeholder and will change once the registry is live.

## Roadmap

1. **Foundation**: repo, tooling, CI, brand
2. **Library**: styles, components, registry, skill
3. **Docs**: a documentation site built entirely with roop

## License

[MIT](./LICENSE)
