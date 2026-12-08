import { Button, ButtonGroup, Input, InputGroup, Separator } from "@roop/ui";

export function ButtonGroupDemo() {
  return (
    <>
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">horizontal</h2>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonGroup aria-label="Pages">
              <Button variant="outline">Previous</Button>
              <Button variant="outline">1</Button>
              <Button variant="outline">2</Button>
              <Button variant="outline">Next</Button>
            </ButtonGroup>
            <ButtonGroup aria-label="Zoom">
              <Button variant="outline" size="sm">
                −
              </Button>
              <Button variant="outline" size="sm">
                +
              </Button>
            </ButtonGroup>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">filled, with separator</h2>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonGroup aria-label="History">
              <Button variant="secondary">Undo</Button>
              <Separator orientation="vertical" decorative />
              <Button variant="secondary">Redo</Button>
            </ButtonGroup>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">vertical</h2>
          <ButtonGroup aria-label="Alignment" orientation="vertical">
            <Button variant="outline">Top</Button>
            <Button variant="outline">Middle</Button>
            <Button variant="outline">Bottom</Button>
          </ButtonGroup>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with inputs</h2>
          <ButtonGroup aria-label="Search">
            <Input aria-label="Search query" placeholder="Search" className="w-56" />
            <Button variant="outline">Search</Button>
          </ButtonGroup>
          <ButtonGroup aria-label="Website">
            <InputGroup className="w-64">
              <span>https://</span>
              <Input aria-label="Domain" placeholder="example.com" />
            </InputGroup>
            <Button variant="outline">Go</Button>
          </ButtonGroup>
        </div>
      </section>
    </>
  );
}
