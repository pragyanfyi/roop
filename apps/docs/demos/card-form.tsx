"use client";

import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  PasswordInput,
} from "@roop/ui";

export default function CardForm() {
  return (
    <Card role="region" aria-labelledby="card-form-title" className="w-full max-w-sm">
      <CardHeader>
        <CardTitle id="card-form-title">Sign in</CardTitle>
      </CardHeader>
      <form className="flex flex-col gap-6" onSubmit={(event) => event.preventDefault()}>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input type="email" placeholder="you@example.com" required />
            </Field>
            <Field>
              <FieldLabel>Password</FieldLabel>
              <PasswordInput required />
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">
            Sign in
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
