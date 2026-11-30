import { Button } from "@roop/ui";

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
    </main>
  );
}
