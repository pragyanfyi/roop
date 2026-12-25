import { DateInput, Field, FieldGroup, FieldLabel } from "@roop/ui";

export default function DateInputLocale() {
  return (
    <FieldGroup className="w-full max-w-3xs">
      <Field>
        <FieldLabel>British English</FieldLabel>
        <DateInput locale="en-GB" defaultValue="2026-11-02" />
      </Field>
      <Field>
        <FieldLabel>German</FieldLabel>
        <DateInput locale="de-DE" defaultValue="2026-11-02" />
      </Field>
      <Field>
        <FieldLabel>Japanese</FieldLabel>
        <DateInput locale="ja-JP" defaultValue="2026-11-02" />
      </Field>
    </FieldGroup>
  );
}
