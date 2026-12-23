import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
  InputGroup,
  Spinner,
} from "@roop/ui";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const variants = ["default", "secondary", "outline", "ghost", "destructive"] as const;

export function SpinnerDemo() {
  return (
    <section className="flex flex-col gap-10">
      <Section title="default">
        <Spinner />
      </Section>

      <Section title="sizes">
        <div className="flex items-center gap-6">
          <Spinner className="size-3" aria-label="Loading, size 3" />
          <Spinner aria-label="Loading, size 4" />
          <Spinner className="size-6" aria-label="Loading, size 6" />
          <Spinner className="size-8" aria-label="Loading, size 8" />
          <Spinner className="size-12" aria-label="Loading, size 12" />
        </div>
      </Section>

      <Section title="colors, from the text color around it">
        <div className="flex items-center gap-6">
          <span className="text-foreground">
            <Spinner className="size-6" aria-label="Loading, foreground" />
          </span>
          <span className="text-muted-foreground">
            <Spinner className="size-6" aria-label="Loading, muted" />
          </span>
          <span className="text-primary">
            <Spinner className="size-6" aria-label="Loading, primary" />
          </span>
          <span className="text-destructive">
            <Spinner className="size-6" aria-label="Loading, destructive" />
          </span>
          <span className="text-chart-2">
            <Spinner className="size-6" aria-label="Loading, chart 2" />
          </span>
        </div>
      </Section>

      <Section title="beside text, hidden from screen readers">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner aria-hidden="true" />
          Loading comments…
        </p>
      </Section>

      <Section title="in a pending button, press to save">
        <div className="flex flex-wrap items-center gap-3">
          {variants.map((variant) => (
            <SaveButton key={variant} variant={variant} />
          ))}
          <Button
            variant="outline"
            size="icon"
            aria-label="Refresh"
            onClick={() => wait(2000)}
            pendingAnnouncement="Refreshing"
          >
            {({ pending }) => (pending ? <Spinner aria-hidden="true" /> : <RefreshIcon />)}
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" disabled>
            <Spinner aria-hidden="true" />
            Loading…
          </Button>
          <Button variant="outline" disabled>
            <Spinner aria-hidden="true" />
            Please wait
          </Button>
          <Button variant="secondary" size="lg" disabled>
            Processing
            <Spinner aria-hidden="true" />
          </Button>
        </div>
      </Section>

      <Section title="in an input group">
        <Field className="max-w-sm">
          <FieldLabel>Username</FieldLabel>
          <InputGroup>
            <Input defaultValue="ada" />
            <Spinner aria-label="Checking username" />
          </InputGroup>
          <FieldDescription>We check that it's free as you type.</FieldDescription>
        </Field>
      </Section>

      <Section title="centered in a card">
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>What your team did this week.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-32 items-center justify-center text-muted-foreground">
              <Spinner className="size-6" aria-label="Loading recent activity" />
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section title="right to left">
        <div dir="rtl" lang="ar" className="flex max-w-sm flex-col items-start gap-3">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner aria-hidden="true" />
            جارٍ تحميل التعليقات…
          </p>
          <Button disabled>
            <Spinner aria-hidden="true" />
            جارٍ الحفظ…
          </Button>
        </div>
      </Section>
    </section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

// Pending until its Promise settles. The label says it's saving, so the spinner is decoration.
function SaveButton({ variant }: { variant: (typeof variants)[number] }) {
  return (
    <Button variant={variant} onClick={() => wait(2000)} pendingAnnouncement="Saving">
      {({ pending }) =>
        pending ? (
          <>
            <Spinner aria-hidden="true" />
            Saving…
          </>
        ) : (
          "Save"
        )
      }
    </Button>
  );
}

function RefreshIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
    </svg>
  );
}
