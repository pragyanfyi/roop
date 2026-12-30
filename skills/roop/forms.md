# Forms

If the project has a form library, keep using it ([below](#with-a-form-library)). If not, the browser and `Field` do most of the work.

## A field

```tsx
// ✗ Wired by hand: the error isn't tied to the input
<Label htmlFor="email">Email</Label>
<Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
{emailError && <p className="text-sm text-red-500">{emailError}</p>}

// ✓ Field connects its parts, with no id. The empty FieldError shows the browser's own message.
<Field name="email">
  <FieldLabel>Email</FieldLabel>
  <Input type="email" required autoComplete="email" />
  <FieldDescription>Receipts go here.</FieldDescription>
  <FieldError />
</Field>
```

`name`, `disabled` and `invalid` go on the `Field`. Stack fields in a `FieldGroup`.

## Submitting

```tsx
// ✗ Button is type="button" unless you say otherwise, so Enter does nothing and nothing is validated
<form>
  <Input value={name} onChange={(e) => setName(e.target.value)} />
  <Button onClick={() => (name ? save(name) : setError("Required"))}>Save</Button>
</form>

// ✓ The browser validates, FormData holds the values, and state is only what the server adds
function TeamForm() {
  const [pending, setPending] = useState(false);
  const [nameError, setNameError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await createTeam(new FormData(event.currentTarget));
      if (result.nameError) setNameError(result.nameError);
      else toast.success("Team created");
    } catch {
      toast.error("Couldn't create the team. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <Field name="name" invalid={nameError ? true : undefined}>
        <FieldLabel>Team name</FieldLabel>
        <Input required onValueChange={() => setNameError("")} />
        <FieldError>{(state) => nameError || state.message}</FieldError>
      </Field>
      <Button type="submit" disabled={pending} focusableWhenDisabled className="self-start">
        Create team
      </Button>
    </form>
  );
}
```

A submit button can't see `onSubmit`'s Promise, so this is the one place you keep `pending` yourself. `invalid={false}` would hide the browser's errors, so pass `undefined`.

## The control that fits

```tsx
// ✗ Input for everything
<Input type="number" /> <Input type="date" /> <Input type="password" /> <Input type="file" />

// ✓ Each goes in a Field the same way and submits under its name. Most draw themselves:
<Select items={[{ value: "in", label: "India" }]} placeholder="Choose a country" />
<Combobox items={people} multiple />
<DatePicker min="2026-01-01" />
<DateInput />
<TimeInput />
<PasswordInput autoComplete="new-password" />
<Textarea autoResize className="max-h-60" />

// ✓ A few need their parts. Their source says which.
<NumberInput min={1} max={20} defaultValue={1}>
  <NumberInputGroup>
    <NumberInputDecrement />
    <NumberInputControl />
    <NumberInputIncrement />
  </NumberInputGroup>
</NumberInput>
<FileInput accept="image/*" maxSize={5_000_000} onReject={() => toast.error("Pick an image under 5 MB.")}>
  <FileInputTrigger>Choose photo</FileInputTrigger>
  <FileInputList><FileInputItem /></FileInputList>
</FileInput>
```

## Values

```tsx
// ✗ Event objects, Date objects and one-item arrays from other libraries
<Select onChange={(e) => setPlan(e.target.value)} />
<DatePicker value={new Date()} />
<Slider value={[volume]} onValueChange={([next]) => setVolume(next)} />

// ✓ onValueChange gets the value itself
<Select items={plans} value={plan} onValueChange={setPlan} />       // string | null
<NumberInput value={seats} onValueChange={setSeats}>{parts}</NumberInput>  // number | null
<DateInput value={birthday} onValueChange={setBirthday} />          // "2026-12-26" | null
<Slider value={volume} onValueChange={setVolume} />                 // number, or [20, 80] for a range
<ToggleGroup value={styles} onValueChange={setStyles} />            // always an array, like Accordion
<Switch checked={on} onCheckedChange={setOn} />
```

## Checkboxes, switches and radios

```tsx
// ✗ Loose flex rows, and a group nobody named
<div className="flex items-center gap-2"><Checkbox id="terms" /><label htmlFor="terms">I agree</label></div>
<p>Visibility</p>
<RadioGroup>…</RadioGroup>

// ✓ Control first for a choice, label first for a settings row
<Field name="terms" orientation="horizontal">
  <Checkbox required />
  <FieldLabel>I agree to the terms</FieldLabel>
  <FieldError />
</Field>
<Field name="digest" orientation="horizontal">
  <FieldLabel>Weekly digest</FieldLabel>
  <FieldDescription>Every Monday morning.</FieldDescription>
  <Switch />
</Field>

// ✓ FieldSet and its legend name a group
<FieldSet>
  <FieldLegend variant="label">Visibility</FieldLegend>
  <RadioGroup name="visibility" defaultValue="private">
    <Field orientation="horizontal"><RadioGroupItem value="private" /><FieldLabel>Only me</FieldLabel></Field>
    <Field orientation="horizontal"><RadioGroupItem value="team" /><FieldLabel>My team</FieldLabel></Field>
  </RadioGroup>
</FieldSet>
```

For choices as boxes, wrap each whole `Field` in a `FieldLabel` and name it with `FieldTitle`.

## With a form library

React Hook Form is worth suggesting for rows people can add, long multi-step forms, or fields that depend on each other. Not for a short form.

```tsx
// ✗ Select has no native change event for register to hear
<Select {...form.register("role")} />

// ✓ Controller, and noValidate so only the library validates
<form noValidate onSubmit={form.handleSubmit(save)}>
  <Controller
    control={form.control}
    name="role"
    render={({ field, fieldState }) => (
      <Field name={field.name} invalid={fieldState.error ? true : undefined}>
        <FieldLabel>Role</FieldLabel>
        <Select items={roles} value={field.value} onValueChange={field.onChange} />
        <FieldError match>{fieldState.error?.message}</FieldError>
      </Field>
    )}
  />
  <Button type="submit" disabled={form.formState.isSubmitting} focusableWhenDisabled>Invite</Button>
</form>
```
