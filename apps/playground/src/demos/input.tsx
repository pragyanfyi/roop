import { Input, InputClear, InputGroup } from "@roop/ui";

export function InputDemo() {
  return (
    <>
      <section className="flex max-w-sm flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <Input aria-label="Name" placeholder="Your name" />
          <Input aria-label="Email" type="email" placeholder="Disabled" disabled />
          <Input aria-label="Username" defaultValue="taken" aria-invalid />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">group</h2>
          <InputGroup>
            <span>https://</span>
            <Input aria-label="Website" placeholder="example.com" />
          </InputGroup>
          <InputGroup>
            <Input type="search" aria-label="Search" placeholder="Search" defaultValue="roop" />
            <InputClear aria-label="Clear search" />
          </InputGroup>
        </div>
      </section>
    </>
  );
}
