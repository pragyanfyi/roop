import { Field, FieldDescription, FieldError, FieldLabel, Input, Textarea } from "@roop/ui";

export function TextareaDemo() {
  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <Input aria-label="Subject" placeholder="Subject" />
          <Textarea aria-label="Message" placeholder="Write a message" />
          <Textarea aria-label="Notes" placeholder="Disabled" disabled />
          <Textarea aria-label="Summary" defaultValue="Too short." aria-invalid />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">auto-resize</h2>
          <Textarea
            aria-label="Comment"
            placeholder="Grows with its text, up to 10 lines"
            autoResize
            className="max-h-56"
          />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">submit on Enter</h2>
          <form
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              event.currentTarget.reset();
            }}
          >
            <Textarea
              aria-label="Chat message"
              placeholder="Enter sends, Shift+Enter adds a line"
              autoResize
              submitShortcut="enter"
            />
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a field</h2>
          <Field>
            <FieldLabel>Bio</FieldLabel>
            <Textarea placeholder="A few lines about you" />
            <FieldDescription>Shown on your public profile.</FieldDescription>
          </Field>
          <Field invalid>
            <FieldLabel>Feedback</FieldLabel>
            <Textarea defaultValue="Meh" />
            <FieldError>Tell us a bit more.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Admin notes</FieldLabel>
            <Textarea defaultValue="Only admins can edit this." />
          </Field>
        </div>
      </section>
    </>
  );
}
