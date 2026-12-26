import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldGroup,
  FieldLabel,
  Switch,
} from "@roop/ui";

export default function CardBordered() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader bordered>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose what we email you about.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field orientation="horizontal">
            <FieldLabel>Replies to my comments</FieldLabel>
            <Switch defaultChecked />
          </Field>
          <Field orientation="horizontal">
            <FieldLabel>Product updates</FieldLabel>
            <Switch />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter bordered className="justify-end">
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  );
}
