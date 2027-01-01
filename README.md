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
# once per project: where @roop is, then roop's colors, radius and motion tokens
npx shadcn registry add @roop=https://roop.pragyan.fyi/r/{name}.json
npx shadcn add @roop/theme

# then any component
npx shadcn add @roop/button
```

### Themes

roop uses shadcn's theme tokens, so shadcn presets and [tweakcn](https://tweakcn.com) themes work with roop components:

- **A shadcn preset** brings its colors, fonts and radius. Its style (Vega, Nova, Lyra and so on) and icons don't carry over, because those are part of shadcn's own component files. Components keep roop's shape.
- **A tweakcn theme** brings its colors, fonts and radius, and its shadows, letter-spacing and spacing.

Use whichever one you like:

```bash
# roop's default: shadcn preset b1Z6B4ZQQ (zinc, blue charts, Geist, 0.625rem radius)
npx shadcn add @roop/theme

# any shadcn preset, from ui.shadcn.com/create
npx shadcn apply --preset <code> --only theme,font

# any tweakcn theme
npx shadcn add https://tweakcn.com/r/themes/<name>.json
```

Keep `--only theme,font` on the preset command. Without it, shadcn also reinstalls the components it knows, like Button, and replaces roop's with its own.

Whichever you apply last wins. Installing a roop component never overwrites your theme. It only adds the tokens your project is missing, such as roop's motion tokens.

The registry isn't live yet, so these commands won't work until it is.

## Roadmap

1. **Foundation**: repo, tooling, CI, brand
2. **Library**: styles, components, registry, skill
3. **Docs**: a documentation site built entirely with roop

## License

[MIT](./LICENSE)
