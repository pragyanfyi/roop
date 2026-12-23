import {
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@roop/ui";
import type { ReactNode } from "react";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

const variants = ["default", "secondary", "destructive", "outline", "ghost", "link"] as const;

function CheckIcon({ side }: { side: "inline-start" | "inline-end" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-icon={side}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

// Points toward the end of the line, flipped in right-to-left text.
function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-icon="inline-end"
      className="rtl:-scale-x-100"
    >
      <path d="M5 12h14m-7-7 7 7-7 7" />
    </svg>
  );
}

const longLabel = "Waiting for a review from the design systems team";

export function BadgeDemo() {
  return (
    <section className="flex flex-col gap-6">
      <Section title="variants">
        <div className="flex flex-wrap items-center gap-2">
          {variants.map((variant) => (
            <Badge key={variant} variant={variant}>
              {variant}
            </Badge>
          ))}
        </div>
      </Section>

      <Section title="with an icon">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>
            <CheckIcon side="inline-start" />
            Verified
          </Badge>
          <Badge variant="secondary">
            <CheckIcon side="inline-start" />
            Published
          </Badge>
          <Badge variant="outline">
            Approved
            <CheckIcon side="inline-end" />
          </Badge>
        </div>
      </Section>

      <Section title="links">
        <p className="text-sm text-muted-foreground">
          `render` turns a badge into a link. Only links and buttons change on hover.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {variants.map((variant) => (
            <Badge key={variant} variant={variant} render={<a href="#/badge" />}>
              {variant}
              <ArrowIcon />
            </Badge>
          ))}
        </div>
      </Section>

      <Section title="counts">
        <div className="flex flex-wrap items-center gap-4">
          {(
            [
              ["Inbox", "8", "default"],
              ["Drafts", "24", "secondary"],
              ["Failed", "99+", "destructive"],
            ] as const
          ).map(([label, count, variant]) => (
            <span key={label} className="flex items-center gap-2 text-sm">
              {label}
              <Badge variant={variant}>{count}</Badge>
            </span>
          ))}
          <Button variant="outline">
            Notifications
            <Badge variant="secondary">3</Badge>
          </Button>
        </div>
      </Section>

      <Section title="in a card header">
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Pro plan</CardTitle>
            <CardDescription>Unlimited projects and members.</CardDescription>
            <CardAction>
              <Badge variant="secondary">Current</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Renews on January 1.</p>
          </CardContent>
        </Card>
      </Section>

      <Section title="long text">
        <p className="text-sm text-muted-foreground">
          A badge stays inside its container. The second one wraps its text in `truncate`.
        </p>
        <div className="flex w-48 flex-col gap-2 rounded-lg border p-3">
          <Badge variant="secondary">{longLabel}</Badge>
          <Badge variant="secondary">
            <CheckIcon side="inline-start" />
            <span className="truncate">{longLabel}</span>
          </Badge>
        </div>
      </Section>

      <Section title="right to left">
        <div dir="rtl" className="flex flex-wrap items-center gap-2">
          <Badge>
            <CheckIcon side="inline-start" />
            موثّق
          </Badge>
          <Badge variant="outline" render={<a href="#/badge" />}>
            عرض الكل
            <ArrowIcon />
          </Badge>
        </div>
      </Section>
    </section>
  );
}
