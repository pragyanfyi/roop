# Popups

Every dialog and drawer needs a title (`className="sr-only"` hides it). Never set `z-index` on a popup.

## Ask before a risky action

```tsx
// ✗ Unstyled, and "OK" doesn't say what happens
if (window.confirm("Are you sure?")) await deleteProject(id);

// ✓ The action's button says what it does, waits for the Promise, and stays open if it fails
<AlertDialog>
  <AlertDialogTrigger variant="destructive-outline">Delete project</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this project?</AlertDialogTitle>
      <AlertDialogDescription>Its 14 files are deleted too. You can't undo this.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction
        variant="destructive"
        action={async () => {
          try {
            await deleteProject(id);
          } catch (error) {
            toast.error("Couldn't delete the project. Try again.");
            throw error; // keeps the dialog open
          }
        }}
      >
        Delete project
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

If it's easy to undo, skip the question: do it, and offer Undo in a toast. `DialogClose` and `DrawerClose` take `action` too.

## One dialog for many rows

```tsx
// ✗ A dialog per row, and one inside a menu that unmounts it on close
{files.map((file) => (
  <MenuContent key={file.id}><Dialog><DialogTrigger>Rename</DialogTrigger>…</Dialog></MenuContent>
))}

// ✓ One dialog outside the list. A controller opens it with the row as its payload.
const [rename] = useState(() => createDialogController<FileRow>());

{files.map((file) => (
  <li key={file.id} className="flex items-center gap-2">
    <span className="min-w-0 flex-1 truncate">{file.name}</span>
    <Menu>
      <MenuTrigger variant="ghost" size="icon" aria-label={`Actions for ${file.name}`}>
        <EllipsisIcon aria-hidden />
      </MenuTrigger>
      <MenuContent>
        <MenuItem onSelect={() => rename.open({ payload: file })}>Rename…</MenuItem>
        <MenuSeparator />
        <MenuItem destructive onSelect={() => remove(file)}>Delete</MenuItem>
      </MenuContent>
    </Menu>
  </li>
))}
<Dialog controller={rename}>
  <DialogContent<FileRow>>
    {({ payload }) => (
      <>
        <DialogHeader><DialogTitle>Rename {payload?.name}</DialogTitle></DialogHeader>
        <DialogBody>{payload && <RenameForm key={payload.id} file={payload} onDone={() => rename.close()} />}</DialogBody>
      </>
    )}
  </DialogContent>
</Dialog>
```

`AlertDialog`, `Drawer`, `Popover` and `Menu` have controllers too.

## Forms and long content

```tsx
// ✗ The parts already pad and scroll, so this pads twice and scrolls the title away
<DialogContent className="max-h-[80vh] max-w-2xl overflow-y-auto p-6">

// ✗ With a form around them, the body can't scroll and the footer is cut off
<DialogContent>
  <form onSubmit={submit}><DialogBody>{fields}</DialogBody><DialogFooter>{actions}</DialogFooter></form>
</DialogContent>

// ✓ The body scrolls by itself. The form sits inside it, and the button reaches it by id.
<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger>Edit profile</DialogTrigger>
  <DialogContent size="xl">
    <DialogHeader><DialogTitle>Edit profile</DialogTitle></DialogHeader>
    <DialogBody><form id="profile" onSubmit={submit}>{fields}</form></DialogBody>
    <DialogFooter>
      <DialogClose>Cancel</DialogClose>
      <Button type="submit" form="profile" disabled={pending} focusableWhenDisabled>Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

Close it with `setOpen(false)` once the save works, not before.

## Dialog on wide screens, drawer on phones

For a form, a picker or long content. A line or two can stay a `Dialog`, and a question is always an `AlertDialog`.

```tsx
// ✗ Written twice, and turning the phone loses what was typed
{wide ? <Dialog><EditForm /></Dialog> : <Drawer><EditForm /></Drawer>}

// ✓ Written once and rendered inside either one
function ResponsiveDialog({ title, footer, children, ...root }: {
  title: string; footer: ReactNode; children: ReactNode;
  open: boolean; onOpenChange: (open: boolean) => void;
}) {
  const wide = useMediaQuery("(min-width: 48rem)");
  return wide ? (
    <Dialog {...root}>
      <DialogContent>
        <DialogHeader><DialogTitle>{title}</DialogTitle></DialogHeader>
        <DialogBody>{children}</DialogBody>
        <DialogFooter>{footer}</DialogFooter>
      </DialogContent>
    </Dialog>
  ) : (
    <Drawer {...root}>
      <DrawerContent>
        <DrawerGrip />
        <DrawerHeader><DrawerTitle>{title}</DrawerTitle></DrawerHeader>
        <DrawerBody>{children}</DrawerBody>
        <DrawerFooter>{footer}</DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

// ✓ `open` and the form's values live above it, so they survive the switch
const [open, setOpen] = useState(false);
const [name, setName] = useState("");

<Button onClick={() => setOpen(true)}>New folder</Button>
<ResponsiveDialog
  title="New folder"
  open={open}
  onOpenChange={setOpen}
  footer={<Button type="submit" form="folder">Create folder</Button>}
>
  <form id="folder" onSubmit={submit}>
    <Field name="name">
      <FieldLabel>Name</FieldLabel>
      <Input required value={name} onValueChange={setName} />
      <FieldError />
    </Field>
  </form>
</ResponsiveDialog>
```

## Something small beside its trigger

```tsx
// ✗ Controls in a tooltip, which can't take focus or a tap
<TooltipContent><Button>Mark all read</Button></TooltipContent>

// ✓ Popover for content, Menu for a list of actions, Tooltip for a few plain words
<Popover>
  <PopoverTrigger variant="ghost">Notifications</PopoverTrigger>
  <PopoverContent>
    <PopoverHeader><PopoverTitle>Notifications</PopoverTitle></PopoverHeader>
    <Button size="sm" onClick={markAllRead}>Mark all read</Button>
  </PopoverContent>
</Popover>
```

## Say what happened

```tsx
// ✗ Its own banner state and timer
setSaved(true); setTimeout(() => setSaved(false), 3000);

// ✓ toast for news that can pass, from anywhere, once the app's root has a <ToastRegion />
toast.success("Invite sent");
toast("Task archived", { action: { label: "Undo", onAction: () => restore(id) } });
toast.promise(upload(file), { loading: "Uploading…", success: "Uploaded", error: "Upload failed. Try again." });

// ✓ Alert for what must stay until it's dealt with
<Alert variant="destructive">
  <AlertTitle>Payment failed</AlertTitle>
  <AlertDescription>Your card expired in November.</AlertDescription>
  <AlertAction><Button size="sm" variant="outline" onClick={updateCard}>Update card</Button></AlertAction>
</Alert>
```
