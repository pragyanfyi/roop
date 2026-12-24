import { Button } from "@roop/ui";

export default function ButtonLink() {
  return (
    <Button variant="outline" render={<a href="/docs" />}>
      Read the docs
    </Button>
  );
}
