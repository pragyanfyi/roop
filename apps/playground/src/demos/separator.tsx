import { Separator } from "@roop/ui";

export function SeparatorDemo() {
  return (
    <>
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
    </>
  );
}
