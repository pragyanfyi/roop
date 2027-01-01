---
name: roop
description: Builds and edits React interfaces with roop, a shadcn registry of components on ui-sdk. Use for any frontend or UI work, such as pages, forms, dashboards, tables, charts, dialogs, styling or new components, in a project that has roop components or `@roop` in components.json, even when the user doesn't mention roop.
---

# roop

roop's components are source files in the user's project, usually `components/ui`. They look like shadcn's, but parts and props differ, so where a shadcn skill disagrees, follow this one. In every example, `✗` marks a mistake and `✓` the way to write it. Copy the shape, not the content.

## Before you write

```bash
# ✗ Writing props from memory

# ✓ Look first
cat components.json                          # import aliases, icon library
ls src/components/ui src/hooks               # what's installed, wherever the aliases point
cat src/app/<a nearby screen>.tsx            # match its imports, data, state and layout
npx shadcn add @roop/table                   # get what's missing, with the project's package runner
cat src/components/ui/table.tsx              # the parts and props of each component you'll use
```

Never add `--overwrite` without asking: the user may have edited these files.

Then read the examples your task touches:

- [forms.md](forms.md): any input, setting, validation or saving
- [popups.md](popups.md): dialogs, drawers, menus, confirmations, tooltips, toasts
- [data.md](data.md): lists, tables, charts, loading, empty and error states
- [screens.md](screens.md): a new screen, layout, phones, dark mode, motion or polish
- [custom.md](custom.md): behavior no roop component has, like drag to reorder

## Everything roop has

```text
Actions    button button-group toggle toolbar menu menubar command(⌘K palette)
Text       input textarea password-input number-input otp-input token-input trigger-menu(@mentions)
Choices    radio-group segmented-control(compact row) select(from a list) combobox(search the list)
           autocomplete(any text, with suggestions) listbox checkbox(saved with a form)
           switch(applies at once) slider rating color-picker
Dates      date-input date-picker time-input calendar        Files  file-input image-cropper
Forms      field label
Popups     dialog alert-dialog drawer(side or bottom panel) popover hover-card tooltip toast
Data       table chart tree timeline waterfall code-block avatar badge kbd
Status     alert(stays on the page) empty skeleton spinner progress(a task) meter(a level, like storage)
Layout     card tabs accordion collapsible carousel resizable scroll-area separator
           navigation-menu pagination stepper
Other      preferences(saved choices, like dark mode) use-media-query use-copy-to-clipboard
```

## Reach for roop before markup

```tsx
// ✗ Hand-made card, badge and button: no focus ring, no dark mode, off the theme
<div className="rounded-lg border bg-white p-6 shadow">
  <h3 className="font-semibold">Deploy key</h3>
  <span className="rounded-full bg-green-100 px-2 text-xs text-green-800">Active</span>
  <button className="rounded bg-red-600 px-3 py-2 text-white" onClick={revoke}>Revoke</button>
</div>

// ✓
<Card>
  <CardHeader>
    <CardTitle>Deploy key</CardTitle>
    <CardDescription>Last used 2 days ago</CardDescription>
    <CardAction><Badge variant="secondary">Active</Badge></CardAction>
  </CardHeader>
  <CardFooter>
    <Button variant="destructive-outline" onClick={revoke}>Revoke key</Button>
  </CardFooter>
</Card>
```

No single component fits? Combine a few: a filter bar is `InputGroup`, `Select` and `Button`. Only when it's pure markup, like a breadcrumb, write semantic HTML with theme tokens. When it needs behavior roop lacks, build only that behavior ([custom.md](custom.md)) and keep roop for every other piece.

## Not shadcn's names

`-` is the shadcn habit, `+` is roop:

```diff
- <Button asChild><a href="/docs">Docs</a></Button>
+ <Button render={<a href="/docs" />}>Docs</Button>

- <DialogTrigger asChild><Button size="sm">Edit</Button></DialogTrigger>
+ <DialogTrigger size="sm">Edit</DialogTrigger>
  Dialog, AlertDialog, Drawer, Popover and Menu triggers are already Buttons. Only Tooltip's isn't:

- <TooltipProvider><Tooltip><TooltipTrigger asChild><Button size="icon"><PinIcon /></Button></TooltipTrigger>
+ <Tooltip><TooltipTrigger render={<Button size="icon" aria-label="Pin" />}><PinIcon aria-hidden /></TooltipTrigger>

- <Sheet><SheetContent side="right">
+ <Drawer side="right"><DrawerContent>

- <DropdownMenuItem onClick={rename}>        and ContextMenuTrigger
+ <MenuItem onSelect={rename}>               and MenuContextTrigger

- <TabsTrigger value="usage" />              <TabsContent value="usage" />
+ <TabsTab value="usage" />                  <TabsPanel value="usage" />

- <Accordion type="multiple">                <AccordionTrigger /> <AccordionContent />
+ <Accordion multiple>                       <AccordionHeader><AccordionTrigger /></AccordionHeader> <AccordionPanel />

- <CollapsibleContent>
+ <CollapsiblePanel>

- <ToggleGroup type="single"><ToggleGroupItem value="left" />
+ <ToggleGroup aria-label="Align"><Toggle value="left" />

- <InputGroup><InputGroupAddon><SearchIcon /></InputGroupAddon><InputGroupInput /></InputGroup>
+ <InputGroup><SearchIcon aria-hidden /><Input aria-label="Search" /></InputGroup>

- import { toast } from "sonner"             <Toaster />
+ import { toast } from "@/components/ui/toast"    <ToastRegion />, once, at the app's root
```

## Buttons that wait

```tsx
// ✗ Tracks what Button already tracks, and fails in silence
<Button
  disabled={loading}
  onClick={async () => { setLoading(true); await publish(); setLoading(false); }}
>
  {loading && <Loader2 className="animate-spin" />} Publish
</Button>

// ✓ Return the Promise and the button stays pending until it settles. Say so if it fails.
<Button onClick={() => publish().catch(() => toast.error("Couldn't publish. Try again."))}>
  Publish
</Button>
```

A form's submit button is different: see [forms.md](forms.md).

## Looks come from variants and tokens

```tsx
// ✗ Restyles roop by hand and ignores the theme
<Button className="h-10 bg-blue-600 px-4 text-white dark:bg-blue-500">
  <PlusIcon className="mr-2 h-4 w-4" /> New project
</Button>
<p className="text-gray-500 dark:text-gray-400">3 projects</p>

// ✓ variant and size first, className only for layout, and icons size themselves
<Button size="lg" className="w-full sm:w-auto">
  <PlusIcon aria-hidden /> New project
</Button>
<p className="text-muted-foreground">3 projects</p>
```

When they want a new look everywhere, change it once at its source: the theme's variables for color, radius or type, or the component's own file for its shape. For a shadcn preset, run `npx shadcn apply --preset <code> --only theme,font`. It brings the preset's colors, fonts and radius, not its style or icons. Without `--only` it replaces roop's components with shadcn's.

## Change what was asked

```tsx
// The task: add a status filter to an old page of hand-made controls.

// ✗ Copies the old style, so there's one more thing to replace later
<select className="rounded border px-2" value={status} onChange={(e) => setStatus(e.target.value)}>

// ✗ Rebuilds the whole page

// ✓ The new Select is roop, in the page's own state and layout. The old input beside it stays as it was.
<input className="rounded border px-2" value={query} onChange={(e) => setQuery(e.target.value)} />
<Select items={statuses} value={status} onValueChange={setStatus}>
  <SelectTrigger aria-label="Status" className="w-40" />
  <SelectContent />
</Select>
```

When the task is to modernize an old page, swap its controls and surfaces for roop's and keep its data, state, routes and wording. When a request is vague, find the real problem in the app and build the smallest thing that solves it.

## Before you finish

Typecheck, then look at it in a browser if you can: light, dark and phone width. Compare your diff with the `✗` examples you read.

More: [roop docs](https://roop.pragyan.fyi/docs), [ui-sdk docs](https://ui-sdk.dev/docs).
