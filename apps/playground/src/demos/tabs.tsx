import {
  Button,
  createTabsController,
  Field,
  FieldLabel,
  Input,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabIcon,
  Textarea,
} from "@roop/ui";
import { useState } from "react";

const variants = ["default", "line"] as const;

type Mailbox = "inbox" | "drafts" | "sent";

// A button outside the tabs selects Sent through this controller.
const mailController = createTabsController<Mailbox>();

function SettingsPanels() {
  return (
    <>
      <TabsPanel value="account">
        Manage your name, email and the workspace you open on sign in.
      </TabsPanel>
      <TabsPanel value="password">
        Choose a new password. You&apos;ll stay signed in on this device.
      </TabsPanel>
      <TabsPanel value="notifications">
        Pick which updates reach your inbox, and how often.
      </TabsPanel>
    </>
  );
}

function SettingsTabs() {
  return (
    <>
      <TabsTab value="account">Account</TabsTab>
      <TabsTab value="password">Password</TabsTab>
      <TabsTab value="notifications">Notifications</TabsTab>
    </>
  );
}

function InboxIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 12h-6l-2 3h-4l-2-3H2" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReplyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 17 4 12l5-5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 18v-2a4 4 0 0 0-4-4H4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path
        d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TabsDemo() {
  const [mailbox, setMailbox] = useState<Mailbox | null>("inbox");
  const [reason, setReason] = useState("none yet");
  return (
    <section className="flex max-w-xl flex-col gap-10">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">{variant}</h2>
          <Tabs defaultValue="account">
            <TabsList aria-label="Settings" variant={variant}>
              <SettingsTabs />
            </TabsList>
            <SettingsPanels />
          </Tabs>
        </div>
      ))}

      {variants.map((variant) => (
        <div key={variant} className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">vertical, {variant}</h2>
          <Tabs defaultValue="account" orientation="vertical">
            <TabsList aria-label="Settings" variant={variant} className="w-40">
              <SettingsTabs />
            </TabsList>
            <SettingsPanels />
          </Tabs>
        </div>
      ))}

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          full width, icons and disabled
        </h2>
        <Tabs defaultValue="inbox">
          <TabsList aria-label="Mail" className="w-full">
            <TabsTab value="inbox" className="flex-1">
              <TabsTabIcon>
                <InboxIcon />
              </TabsTabIcon>
              Inbox
            </TabsTab>
            <TabsTab value="replies" className="flex-1">
              <TabsTabIcon mirror>
                <ReplyIcon />
              </TabsTabIcon>
              Replies
            </TabsTab>
            <TabsTab value="starred" className="flex-1" aria-label="Starred">
              <TabsTabIcon>
                <StarIcon />
              </TabsTabIcon>
            </TabsTab>
            <TabsTab value="reports" className="flex-1" disabled>
              Reports
            </TabsTab>
          </TabsList>
          <TabsPanel value="inbox">3 unread conversations.</TabsPanel>
          <TabsPanel value="replies">
            Replies to you. Its icon mirrors in right-to-left text.
          </TabsPanel>
          <TabsPanel value="starred">An icon-only tab, named by its aria-label.</TabsPanel>
          <TabsPanel value="reports">Never shows; arrows still reach its tab.</TabsPanel>
        </Tabs>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          manual activation, keep mounted
        </h2>
        <Tabs defaultValue="reply" activation="manual">
          <TabsList aria-label="Compose" variant="line">
            <TabsTab value="reply">Reply</TabsTab>
            <TabsTab value="details">Details</TabsTab>
          </TabsList>
          <TabsPanel value="reply" keepMounted>
            <Field>
              <FieldLabel>Message</FieldLabel>
              <Textarea placeholder="Write a draft, switch tabs, and come back." />
            </Field>
          </TabsPanel>
          <TabsPanel value="details">
            <Field>
              <FieldLabel>Subject</FieldLabel>
              <Input defaultValue="Re: Launch plan" />
            </Field>
          </TabsPanel>
        </Tabs>
        <p className="text-sm text-muted-foreground">
          Arrow keys move focus; Enter or Space selects. The draft survives switching tabs.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">controlled and controller</h2>
        <Tabs
          value={mailbox}
          controller={mailController}
          onValueChange={(next, details) => {
            setMailbox(next);
            setReason(details.reason);
          }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <TabsList aria-label="Mailbox">
              <TabsTab value="inbox">Inbox</TabsTab>
              <TabsTab value="drafts">Drafts</TabsTab>
              <TabsTab value="sent">Sent</TabsTab>
            </TabsList>
            <Button variant="ghost" size="sm" onClick={() => mailController.select("sent")}>
              Show sent mail
            </Button>
          </div>
          <TabsPanel value="inbox">Nothing new.</TabsPanel>
          <TabsPanel value="drafts">2 drafts waiting.</TabsPanel>
          <TabsPanel value="sent">Last sent yesterday.</TabsPanel>
        </Tabs>
        <p className="text-sm text-muted-foreground">
          {mailbox ?? "none"}, last change: {reason}
        </p>
      </div>
    </section>
  );
}
