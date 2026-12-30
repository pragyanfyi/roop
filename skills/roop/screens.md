# Screens and polish

The user's own design direction comes first, then the app's other screens. These are the defaults.

## One main action

```tsx
// ✗ Everything shouts, cards sit in cards, and "Submit" says nothing
<Card><CardContent>
  <Card><CardContent>
    <Button>Submit</Button> <Button>Cancel</Button> <Button variant="destructive">Export</Button>
  </CardContent></Card>
</CardContent></Card>

// ✓ One default button per view, the rest quieter, red only for destroying things
<main className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 md:p-6">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <h1 className="text-xl font-semibold">Billing</h1>
    <div className="flex gap-2">
      <Button variant="outline">Export invoices</Button>
      <Button>Change plan</Button>
    </div>
  </div>
  <Card>
    <CardHeader>
      <CardTitle><h2>Payment method</h2></CardTitle>
      <CardDescription>Charged on the 1st of each month.</CardDescription>
    </CardHeader>
    <CardContent>{method}</CardContent>
    <CardFooter bordered><Button variant="outline" size="sm">Update card</Button></CardFooter>
  </Card>
</main>
```

Use a `Card` for one subject, not around everything. Cap long text with `max-w-prose`, and put `tabular-nums` on numbers that change or line up.

## Phones

```tsx
// ✗ Hides with JavaScript, so the server sends the phone layout and it jumps
const wide = useMediaQuery("(min-width: 48rem)");
{wide && <Filters />}

// ✓ CSS shows, hides and rearranges
<div className="grid gap-4 md:grid-cols-[14rem_1fr]">
  <aside className="hidden md:block"><Filters /></aside>
  <Drawer>
    <DrawerTrigger className="w-fit md:hidden">Filters</DrawerTrigger>
    <DrawerContent>
      <DrawerGrip />
      <DrawerHeader><DrawerTitle>Filters</DrawerTitle></DrawerHeader>
      <DrawerBody className="pb-4"><Filters /></DrawerBody>
    </DrawerContent>
  </Drawer>
  <section className="min-w-0">{results}</section>
</div>
```

Keep `useMediaQuery` for when the component itself changes, like a dialog that becomes a drawer ([popups.md](popups.md)). Two copies of the same filters share their values through the parent.

## Motion

roop's components already animate, so add nothing to them.

```tsx
// ✗ Slow, animates everything, replays on each render, ignores reduced motion
<Card className="animate-bounce transition-all duration-700 hover:scale-110" />

// ✓ Your own elements: only transform and opacity, on roop's timings
<a className="transition-opacity duration-(--duration-fast) ease-out hover:opacity-80" href="/changelog">
  Changelog
</a>
```

`--duration-fast` is for hover and press, `--duration-normal` for small popups and `--duration-slow` for large panels. All drop to 0 when people turn off motion. Move things only to give feedback, show where something came from or soften a jump, never for keyboard actions or things people do all day. Use transitions, not keyframes, for anything people can trigger again midway.

## Dark mode

```tsx
// ✗ A ThemeProvider and localStorage by hand, which flash the wrong theme on load

// ✓ preferences saves the choice and applies it before the first paint. It exports all of these.
export const theme = createColorScheme({ global: true, storage: createLocalStorage("theme") });

// Around the whole app, at the top of <body>. If a server renders it, put this in a "use client"
// file and add suppressHydrationWarning to <html>.
<Preferences preferences={[theme]}>{children}</Preferences>

// The control
const { value } = usePreference(theme);

<SegmentedControl aria-label="Theme" value={value} onValueChange={(next) => theme.set(next as typeof value)}>
  <SegmentedControlItem value="system">System</SegmentedControlItem>
  <SegmentedControlItem value="light">Light</SegmentedControlItem>
  <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
</SegmentedControl>
```

If the app already switches themes, keep what it has: roop only needs the `dark` class.

Parts of this file and [data.md](data.md) are adapted from the skills by [shadcn/ui](https://github.com/shadcn-ui/ui) and [Emil Kowalski](https://github.com/emilkowalski/skills), both MIT.
