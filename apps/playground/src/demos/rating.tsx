import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Rating,
  RatingItem,
} from "@roop/ui";
import { useState } from "react";

const sizes = ["sm", "md", "lg"] as const;

const ratingSizes = ["sm", "md", "lg"] as const;

export function RatingDemo() {
  return (
    <>
      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <Rating aria-label="Rating" />
          <Rating aria-label="Rating with a score" defaultValue={3} />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">sizes</h2>
          {ratingSizes.map((size) => (
            <Rating key={size} aria-label={`Rating, ${size}`} size={size} defaultValue={4} />
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">half stars</h2>
          <Rating aria-label="Half-star rating" step={0.5} defaultValue={3.5} />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            ten, looping and deselectable
          </h2>
          <Rating
            aria-label="Difficulty"
            max={10}
            loop
            deselectable
            defaultValue={6}
            getValueLabel={(value, max) => `${value} of ${max}`}
          />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">custom icon</h2>
          <Rating aria-label="Love it" defaultValue={2} size="lg">
            <RatingItem>
              <HeartIcon />
            </RatingItem>
          </Rating>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">read-only average</h2>
          <div className="flex items-center gap-2">
            <Rating
              value={4.2}
              readOnly
              size="sm"
              getValueLabel={(value, max) => `Rated ${value} out of ${max}`}
            />
            <span className="text-sm text-muted-foreground">4.2 (128 reviews)</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled and invalid</h2>
          <Rating aria-label="Disabled rating" defaultValue={2} disabled />
          <Rating aria-label="Invalid rating" defaultValue={2} aria-invalid />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a form</h2>
          <RatingForm />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">field</h2>
          <Field invalid>
            <FieldLabel>Cleanliness</FieldLabel>
            <Rating defaultValue={1} />
            <FieldError>Tell us what could be cleaner.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Check-in</FieldLabel>
            <Rating defaultValue={4} />
            <FieldDescription>You can rate check-in after your stay.</FieldDescription>
          </Field>
        </div>
      </section>
    </>
  );
}

function RatingForm() {
  const [submitted, setSubmitted] = useState<string>();
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("stay")));
      }}
    >
      <Field>
        <FieldLabel>Rate your stay</FieldLabel>
        <Rating name="stay" step={0.5} required />
        <FieldDescription>Your host sees this.</FieldDescription>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Send review</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
        <output className="text-sm text-muted-foreground">
          {submitted && `Submitted: ${submitted}`}
        </output>
      </div>
    </form>
  );
}

function HeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
    </svg>
  );
}
