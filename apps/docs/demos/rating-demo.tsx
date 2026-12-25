import { Field, FieldLabel, Rating } from "@roop/ui";

export default function RatingDemo() {
  return (
    <Field name="stay" className="w-fit">
      <FieldLabel>Rate your stay</FieldLabel>
      <Rating defaultValue={3} />
    </Field>
  );
}
