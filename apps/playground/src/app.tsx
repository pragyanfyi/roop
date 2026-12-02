import { Button, ButtonGroup, Input, InputClear, InputGroup, Label, Separator } from "@roop/ui";

const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const sizes = ["sm", "md", "lg"] as const;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function App() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">Button</h1>

      <section className="flex flex-col gap-6">
        {variants.map((variant) => (
          <div key={variant} className="flex flex-col gap-3">
            <h2 className="text-sm font-medium text-muted-foreground">{variant}</h2>
            <div className="flex flex-wrap items-center gap-3">
              {sizes.map((size) => (
                <Button key={size} variant={variant} size={size}>
                  Button
                </Button>
              ))}
              <Button variant={variant} size="icon" aria-label="Add">
                +
              </Button>
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">disabled</h2>
        <div className="flex flex-wrap items-center gap-3">
          {variants.map((variant) => (
            <Button key={variant} variant={variant} disabled>
              Button
            </Button>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">pending</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => wait(1500)} pendingAnnouncement="Saving">
            Click me
          </Button>
        </div>
      </section>
      <h1 className="text-3xl font-semibold tracking-tight">Separator</h1>

      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">horizontal</h2>
          <div className="flex flex-col gap-3">
            <p className="text-sm">Account details</p>
            <Separator />
            <p className="text-sm">Billing</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">vertical</h2>
          <nav aria-label="Legal" className="flex items-center gap-3 text-sm">
            <a href="#privacy">Privacy</a>
            <Separator orientation="vertical" />
            <a href="#terms">Terms</a>
            <Separator orientation="vertical" />
            <a href="#cookies">Cookies</a>
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">decorative</h2>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Separator decorative className="flex-1" />
            or
            <Separator decorative className="flex-1" />
          </div>
        </div>
      </section>

      <h1 className="text-3xl font-semibold tracking-tight">Input</h1>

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
      <h1 className="text-3xl font-semibold tracking-tight">Button group</h1>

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

      <h1 className="text-3xl font-semibold tracking-tight">Label</h1>

      <section className="flex max-w-sm flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with an input</h2>
          <Label htmlFor="label-email">Email</Label>
          <Input id="label-email" type="email" placeholder="you@example.com" />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">wrapping a checkbox</h2>
          <Label>
            <input type="checkbox" defaultChecked />
            Send me product updates
          </Label>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled</h2>
          <Label>
            <input type="checkbox" disabled />
            Remember me (wrapped)
          </Label>
          <div className="flex items-center gap-2">
            <input id="label-peer" type="checkbox" className="peer" disabled />
            <Label htmlFor="label-peer">Remember me (peer)</Label>
          </div>
          <div className="group flex flex-col gap-3" data-disabled="">
            <Label htmlFor="label-group">Username (group)</Label>
            <Input id="label-group" placeholder="Disabled" disabled />
          </div>
        </div>
      </section>
    </main>
  );
}
