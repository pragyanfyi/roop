import { Alert, AlertAction, AlertDescription, AlertTitle, Button } from "@roop/ui";
import { useState } from "react";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function InfoIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </Icon>
  );
}

function ErrorIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4M12 16h.01" />
    </Icon>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex max-w-lg flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

// Appears after a click, so it keeps the default role="alert" and a screen reader reads it out.
function FailedPayment() {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button className="self-start" variant="outline" onClick={() => setFailed(true)}>
        Pay now
      </Button>
      {failed && (
        <Alert variant="destructive">
          <ErrorIcon />
          <AlertTitle>Payment failed</AlertTitle>
          <AlertDescription>Your card was declined. Try another card.</AlertDescription>
          <AlertAction>
            <Button size="sm" variant="outline" onClick={() => setFailed(false)}>
              Dismiss
            </Button>
          </AlertAction>
        </Alert>
      )}
    </>
  );
}

// The status element is always there and only its content changes, so the change is announced.
function SavedChanges() {
  const [saved, setSaved] = useState(false);
  return (
    <>
      <Button className="self-start" variant="outline" onClick={() => setSaved(!saved)}>
        {saved ? "Undo" : "Save"}
      </Button>
      <Alert role="status">
        <InfoIcon />
        <AlertTitle>{saved ? "Changes saved" : "You have unsaved changes"}</AlertTitle>
      </Alert>
    </>
  );
}

// Most of these are part of the page from the start, so they drop the role: there's nothing to
// announce.
export function AlertDemo() {
  return (
    <section className="flex flex-col gap-10">
      <Section title="default">
        <Alert role={undefined}>
          <InfoIcon />
          <AlertTitle>Scheduled maintenance</AlertTitle>
          <AlertDescription>The dashboard will be read-only on Sunday morning.</AlertDescription>
        </Alert>
      </Section>

      <Section title="destructive">
        <Alert role={undefined} variant="destructive">
          <ErrorIcon />
          <AlertTitle>Your trial has ended</AlertTitle>
          <AlertDescription>Choose a plan to keep your projects.</AlertDescription>
        </Alert>
      </Section>

      <Section title="without an icon">
        <Alert role={undefined}>
          <AlertTitle>Scheduled maintenance</AlertTitle>
          <AlertDescription>The dashboard will be read-only on Sunday morning.</AlertDescription>
        </Alert>
      </Section>

      <Section title="title or description only">
        <Alert role={undefined}>
          <InfoIcon />
          <AlertTitle>This project is archived</AlertTitle>
        </Alert>
        <Alert role={undefined}>
          <AlertTitle>This project is archived</AlertTitle>
        </Alert>
        <Alert role={undefined}>
          <InfoIcon />
          <AlertDescription>Only owners can change billing details.</AlertDescription>
        </Alert>
      </Section>

      <Section title="with an action">
        <Alert role={undefined}>
          <InfoIcon />
          <AlertTitle>Update available</AlertTitle>
          <AlertDescription>Restart the app to finish installing version 2.4.</AlertDescription>
          <AlertAction>
            <Button size="sm">Restart</Button>
          </AlertAction>
        </Alert>
        <Alert role={undefined}>
          <AlertTitle>This project is archived</AlertTitle>
          <AlertAction>
            <Button size="sm" variant="outline">
              Restore
            </Button>
          </AlertAction>
        </Alert>
        <Alert role={undefined}>
          <InfoIcon />
          <AlertTitle>Grace invited you to a team</AlertTitle>
          <AlertDescription>You'll be able to edit every project in it.</AlertDescription>
          <AlertAction>
            <Button size="sm" variant="ghost">
              Decline
            </Button>
            <Button size="sm">Accept invite</Button>
          </AlertAction>
        </Alert>
      </Section>

      <Section title="long text">
        <Alert role={undefined}>
          <InfoIcon />
          <AlertTitle>
            Some files in this folder were skipped because their names are too long to sync
          </AlertTitle>
          <AlertDescription>
            <p>
              Rename them and they'll sync the next time the app is open. Until then they stay on
              this device only.
            </p>
            <p>quarterly_report_final_final_reviewed_by_everyone_approved_version_2026_12.pdf</p>
          </AlertDescription>
          <AlertAction>
            <Button size="sm" variant="outline">
              Show files
            </Button>
          </AlertAction>
        </Alert>
      </Section>

      <Section title="list and link in the description">
        <Alert role={undefined} variant="destructive">
          <ErrorIcon />
          <AlertTitle>We couldn't verify your address</AlertTitle>
          <AlertDescription>
            Check these and try again:
            <ul className="list-disc ps-4">
              <li>The postal code matches the city</li>
              <li>The street number is included</li>
            </ul>
          </AlertDescription>
        </Alert>
        <Alert role={undefined}>
          <InfoIcon />
          <AlertTitle>Two-factor authentication is off</AlertTitle>
          <AlertDescription>
            Turn it on in <a href="#/alert">your security settings</a> to protect your account.
          </AlertDescription>
        </Alert>
      </Section>

      <Section title="appears after an action">
        <FailedPayment />
      </Section>

      <Section title='role="status"'>
        <SavedChanges />
      </Section>

      <Section title="right to left">
        <div dir="rtl">
          <Alert role={undefined}>
            <InfoIcon />
            <AlertTitle>يتوفر تحديث جديد</AlertTitle>
            <AlertDescription>أعد تشغيل التطبيق لإكمال تثبيت الإصدار الجديد.</AlertDescription>
            <AlertAction>
              <Button size="sm">إعادة التشغيل</Button>
            </AlertAction>
          </Alert>
        </div>
      </Section>
    </section>
  );
}
