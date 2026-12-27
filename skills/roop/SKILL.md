---
name: roop
description: Builds and edits React interfaces with roop, a shadcn registry of components on ui-sdk. Use for any frontend or UI work, such as pages, forms, dashboards, tables, charts, dialogs, styling or new components, in a project that has roop components or `@roop` in components.json, even when the user doesn't mention roop.
---

# roop

roop components are source files in the user's project. They look like shadcn's but aren't the same, so when this skill and a shadcn skill disagree, follow this one.

## Steps

1. **See what's there.** Read `components.json` for aliases, then list the `ui` and `hooks` folders. Look at a nearby screen and match how it's built: its imports, data, state and layout.
2. **Settle what to build.** If the request is vague, find the real problem in the app and build the smallest thing that solves it. Don't redesign what wasn't asked for.
3. **Pick, in this order:**
   1. A roop component.
   2. Several roop components put together.
   3. New behavior roop lacks, like drag to reorder or a seat picker: read [custom.md](custom.md).
   4. Only markup, like a breadcrumb: semantic HTML with theme tokens.
4. **Read before you write.** Open the source of each installed component you use for its parts and props. For one that isn't installed, run `npx shadcn add @roop/<name>` with the project's package runner, then read it. Don't write props from memory.
5. **For a new screen, or any polish or motion,** read [design.md](design.md).
6. **Check it.** Typecheck, then look at it in a browser if you can: light, dark and phone width.

## Everything roop has

Some may not be installed yet.

- **Actions:** button, button-group, toggle, toolbar, menu, menubar, command
- **Text and numbers:** input, textarea, password-input, number-input, otp-input, token-input, trigger-menu (@mentions)
- **Choices:** checkbox, radio-group, switch, segmented-control, select, combobox, autocomplete, listbox, slider, rating, color-picker
- **Dates and files:** date-input, date-picker, time-input, calendar, file-input, image-cropper
- **Form parts:** field, label
- **Over the page:** dialog, alert-dialog, drawer, popover, hover-card, tooltip, toast
- **Data and status:** table, chart, tree, timeline, waterfall, badge, avatar, meter, progress, spinner, skeleton, empty, alert, code-block, kbd
- **Layout and moving around:** card, tabs, accordion, collapsible, carousel, resizable, scroll-area, separator, navigation-menu, pagination, stepper
- **Hooks:** use-media-query, use-copy-to-clipboard
- **Saved choices like dark mode:** preferences

## Which one

| Need | Use |
| --- | --- |
| One of a few options, all visible | `radio-group`, or `segmented-control` for a compact row |
| One of a list | `select`; `combobox` to search it; `autocomplete` if any text is allowed |
| A setting that applies at once / a choice in a form | `switch` / `checkbox` |
| A focused task / a side or bottom panel | `dialog` / `drawer` with `side` |
| A form, picker or long content in a dialog | `dialog` on wide screens, bottom `drawer` on phones ([below](#dialog-or-drawer)) |
| A question before a risky action | `alert-dialog`, on every screen size |
| Something small beside its trigger | `popover`; `menu` for actions; `tooltip` for plain text only |
| News of what just happened / a message that stays | `toast` / `alert` |
| Nothing to show / still loading | `empty` / `skeleton` |
| Rows of data | `table` |
| Rows to sort, filter, select or page through | TanStack Table for the logic, `table` for the markup |
| A chart | Recharts inside `chart`; for live streaming data, Liveline |
| A copy button | `useCopyToClipboard`; `code-block` already has one |
| To hide or rearrange by screen size | Tailwind, like `hidden md:block`, not `useMediaQuery` |

TanStack Table and Recharts change between major versions, so check which one is installed.

## Not like shadcn

| shadcn | roop |
| --- | --- |
| `asChild` | `render={<a href="/docs" />}` |
| `Sheet` | `Drawer` with `side` |
| `DropdownMenu*`, `ContextMenu*` | `Menu*`, with `MenuContextTrigger` for a right-click |
| `TabsTrigger`, `TabsContent` | `TabsTab`, `TabsPanel` |
| `AccordionContent`, `CollapsibleContent` | `AccordionPanel`, `CollapsiblePanel` |
| `ToggleGroupItem` | `Toggle` |
| `sonner`, `<Toaster />` | `toast()` from `toast`, with one `<ToastRegion />` at the app's root |
| `InputGroupAddon`, `InputGroupInput` | Text, icons and `Input` straight inside `InputGroup` |
| `TooltipProvider` | Nothing |

- **Pending buttons:** return a Promise from `onClick` and `Button` handles the rest, with no loading state of your own. This doesn't cover a form's `onSubmit` ([Forms](#forms)). `DialogClose` and `AlertDialogAction` take an `action` that does the same and closes when it resolves.
- **Triggers are already buttons.** `DialogTrigger`, `DrawerTrigger`, `PopoverTrigger` and `MenuTrigger` take Button's `variant` and `size`. Only `TooltipTrigger` needs `render={<Button />}`.
- **Fields connect themselves.** Put a `FieldLabel`, a control and an empty `<FieldError />` in a `Field`, with no `id` or `htmlFor`. Put `name`, `disabled` and `invalid` on the `Field`. The empty `FieldError` shows the browser's own message.
- **Long content** goes in `DialogBody` or `DrawerBody`, which scroll.
- **Dates are ISO strings**, like `"2026-12-26"`, not `Date` objects.

## Dialog or drawer

Pick with `useMediaQuery("(min-width: 48rem)")`. A line or two can stay a `dialog` everywhere.

- Write the content once and render it inside either one.
- Keep `open` and the form's values in the parent, above the switch. Otherwise resizing or turning the phone closes it or loses what was typed.

## Forms

1. **Use the project's form library** if it has one.
2. **Otherwise use a plain `<form>`** with `Field`, `required`, `type` and `FormData`. The browser validates it.
3. **For rows people can add, long multi-step forms, or fields that depend on each other,** suggest React Hook Form. Connect each control with `Controller`, passing `field.onChange` to `onValueChange` or `onCheckedChange`, and put `noValidate` on the form.

- **Errors from a server or a library:** set `invalid={error ? true : undefined}` on the `Field` and show the text in `<FieldError match>{error}</FieldError>`. Clear a server's error when the value changes.
- **Saving:** a submit button doesn't follow `onSubmit`. Keep your own pending state and give the `Button` `type="submit"`, `disabled={pending}` and `focusableWhenDisabled`.

## Rules

- Use a component's `variant` and `size` before any class. On roop components, `className` is for layout only.
- Color with tokens (`bg-card`, `text-muted-foreground`), never `bg-blue-500` or hand-written `dark:` colors.
- Don't set `z-index` on popups or size icons inside components.
- Give every dialog and drawer a title (`className="sr-only"` hides it) and every icon-only button an `aria-label`.
- The user owns these files. Edit one when they want a different look everywhere, and never run `add --overwrite` without asking.
- To change the theme, use `npx shadcn apply --preset <code> --only theme,font`. Without `--only`, it replaces roop's components with shadcn's.

More: [roop docs](https://roop.pragyan.fyi/docs), [ui-sdk docs](https://ui-sdk.dev/docs).
