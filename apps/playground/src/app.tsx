import {
  Button,
  ButtonGroup,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  CheckboxGroup,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
  Input,
  InputClear,
  InputGroup,
  Label,
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  OtpInput,
  OtpInputGroup,
  OtpInputSeparator,
  OtpInputSlot,
  PasswordInput,
  RadioGroup,
  RadioGroupItem,
  Rating,
  RatingItem,
  Separator,
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
  Switch,
  Textarea,
} from "@roop/ui";
import { useState } from "react";
import { ThemeSwitcher } from "./theme-switcher";

const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const sizes = ["sm", "md", "lg"] as const;

const plans = [
  { value: "hobby", title: "Hobby", description: "Free for personal projects." },
  { value: "pro", title: "Pro", description: "$20 per month for growing teams." },
  { value: "enterprise", title: "Enterprise", description: "Custom pricing and support." },
];

const members = [
  { name: "Ada Lovelace", email: "ada@example.com", role: "Owner" },
  { name: "Grace Hopper", email: "grace@example.com", role: "Editor" },
  { name: "Alan Turing", email: "alan@example.com", role: "Viewer" },
];

const stats = [
  { label: "Revenue", value: "$45,231", change: "+20.1% from last month" },
  { label: "Subscriptions", value: "2,350", change: "+180 from last month" },
  { label: "Active now", value: "573", change: "+12 since last hour" },
];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function App() {
  const [toppings, setToppings] = useState<string>();
  const [wifi, setWifi] = useState(true);
  const [syncLocked, setSyncLocked] = useState(true);
  const [settings, setSettings] = useState<string>();
  const [plan, setPlan] = useState<string | null>("pro");
  const [shipping, setShipping] = useState<string>();
  const [compute, setCompute] = useState<string>();

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 p-8">
      <ThemeSwitcher />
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
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="label-before-switch" disabled>
              Location access (label first)
            </Label>
            <Switch id="label-before-switch" disabled />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="label-before-checkbox" disabled>
              Show previews (label first)
            </Label>
            <Checkbox id="label-before-checkbox" disabled defaultChecked />
          </div>
        </div>
      </section>

      <h1 className="text-3xl font-semibold tracking-tight">Field</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with a description</h2>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" placeholder="you@example.com" />
            <FieldDescription>We'll only use it to send receipts.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">invalid</h2>
          <Field invalid>
            <FieldLabel>Username</FieldLabel>
            <Input defaultValue="hollis" />
            <FieldDescription>Letters, numbers and dashes.</FieldDescription>
            <FieldError>That username is taken.</FieldError>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">browser validation</h2>
          <form className="flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
            <Field>
              <FieldLabel>Website</FieldLabel>
              <Input type="url" required placeholder="https://example.com" />
              <FieldError />
            </Field>
            <Button type="submit" variant="outline" className="self-start">
              Submit
            </Button>
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled</h2>
          <Field disabled>
            <FieldLabel>Plan</FieldLabel>
            <Input defaultValue="Pro" />
            <FieldDescription>Contact your admin to change plans.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">field set</h2>
          <FieldSet>
            <FieldLegend>Shipping address</FieldLegend>
            <FieldDescription>Where we send your order.</FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel>Street</FieldLabel>
                <Input placeholder="1 Main St" />
              </Field>
              <Field>
                <FieldLabel>City</FieldLabel>
                <Input placeholder="Springfield" />
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled field set</h2>
          <FieldSet disabled>
            <FieldLegend variant="label">Billing</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldLabel>Card holder</FieldLabel>
                <Input defaultValue="Hollis Park" />
                <FieldDescription>As printed on the card.</FieldDescription>
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>
      </section>

      <h1 className="text-3xl font-semibold tracking-tight">Textarea</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <Input aria-label="Subject" placeholder="Subject" />
          <Textarea aria-label="Message" placeholder="Write a message" />
          <Textarea aria-label="Notes" placeholder="Disabled" disabled />
          <Textarea aria-label="Summary" defaultValue="Too short." aria-invalid />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">auto-resize</h2>
          <Textarea
            aria-label="Comment"
            placeholder="Grows with its text, up to 10 lines"
            autoResize
            className="max-h-56"
          />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">submit on Enter</h2>
          <form
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              event.currentTarget.reset();
            }}
          >
            <Textarea
              aria-label="Chat message"
              placeholder="Enter sends, Shift+Enter adds a line"
              autoResize
              submitShortcut="enter"
            />
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a field</h2>
          <Field>
            <FieldLabel>Bio</FieldLabel>
            <Textarea placeholder="A few lines about you" />
            <FieldDescription>Shown on your public profile.</FieldDescription>
          </Field>
          <Field invalid>
            <FieldLabel>Feedback</FieldLabel>
            <Textarea defaultValue="Meh" />
            <FieldError>Tell us a bit more.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Admin notes</FieldLabel>
            <Textarea defaultValue="Only admins can edit this." />
          </Field>
        </div>
      </section>
      <h1 className="text-3xl font-semibold tracking-tight">Checkbox</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">states</h2>
          <div className="flex items-center gap-4">
            <Checkbox aria-label="Unchecked" />
            <Checkbox aria-label="Checked" defaultChecked />
            <Checkbox aria-label="Indeterminate" defaultChecked="indeterminate" />
            <Checkbox aria-label="Invalid" aria-invalid />
            <Checkbox aria-label="Invalid and checked" aria-invalid defaultChecked />
            <Checkbox aria-label="Disabled" disabled />
            <Checkbox aria-label="Disabled and checked" disabled defaultChecked />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with a label</h2>
          <div className="flex items-center gap-2">
            <Checkbox id="checkbox-terms" />
            <Label htmlFor="checkbox-terms">Accept terms (htmlFor)</Label>
          </div>
          <Label>
            <Checkbox defaultChecked />
            Remember me (wrapped)
          </Label>
          <Label>
            <Checkbox disabled />
            Keep me signed in (disabled)
          </Label>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a field</h2>
          <Field orientation="horizontal">
            <Checkbox />
            <FieldLabel>Email me product updates</FieldLabel>
            <FieldDescription>About once a month. Unsubscribe anytime.</FieldDescription>
          </Field>
          <Field orientation="horizontal" invalid>
            <Checkbox />
            <FieldLabel>I agree to the terms</FieldLabel>
            <FieldError>You need to accept the terms to continue.</FieldError>
          </Field>
          <Field orientation="horizontal" disabled>
            <Checkbox defaultChecked />
            <FieldLabel>Share usage data</FieldLabel>
            <FieldDescription>Managed by your organization.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">group in a field set</h2>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const checked = new FormData(event.currentTarget).getAll("toppings");
              setToppings(checked.join(", ") || "nothing");
            }}
          >
            <FieldSet>
              <FieldLegend variant="label">Toppings</FieldLegend>
              <FieldDescription>Pick as many as you like.</FieldDescription>
              <CheckboxGroup name="toppings" defaultValue={["cheese"]}>
                <Label>
                  <Checkbox value="cheese" />
                  Cheese
                </Label>
                <Label>
                  <Checkbox value="mushrooms" />
                  Mushrooms
                </Label>
                <Label>
                  <Checkbox value="olives" />
                  Olives
                </Label>
              </CheckboxGroup>
            </FieldSet>
            <div className="flex items-center gap-3">
              <Button type="submit" variant="outline">
                Submit
              </Button>
              <output className="text-sm text-muted-foreground">
                {toppings && `Submitted: ${toppings}`}
              </output>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">invalid field set</h2>
          <FieldSet>
            <FieldLegend variant="label">Interests</FieldLegend>
            <Field invalid>
              <CheckboxGroup defaultValue={["design"]}>
                <Label>
                  <Checkbox value="design" />
                  Design
                </Label>
                <Label>
                  <Checkbox value="engineering" />
                  Engineering
                </Label>
                <Label>
                  <Checkbox value="writing" />
                  Writing
                </Label>
              </CheckboxGroup>
              <FieldError>Pick at least two interests.</FieldError>
            </Field>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled field set</h2>
          <FieldSet disabled>
            <FieldLegend variant="label">Notifications</FieldLegend>
            <CheckboxGroup defaultValue={["email"]}>
              <Label>
                <Checkbox value="email" />
                Email
              </Label>
              <Label>
                <Checkbox value="sms" />
                SMS
              </Label>
            </CheckboxGroup>
          </FieldSet>
        </div>
      </section>
      <h1 className="text-3xl font-semibold tracking-tight">Switch</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">states</h2>
          <div className="flex items-center gap-4">
            <Switch aria-label="Off" />
            <Switch aria-label="On" defaultChecked />
            <Switch aria-label="Invalid" aria-invalid />
            <Switch aria-label="Invalid and on" aria-invalid defaultChecked />
            <Switch aria-label="Disabled" disabled />
            <Switch aria-label="Disabled and on" disabled defaultChecked />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">sizes</h2>
          <div className="flex items-center gap-4">
            <Switch aria-label="Small" size="sm" />
            <Switch aria-label="Small and on" size="sm" defaultChecked />
            <Switch aria-label="Medium" />
            <Switch aria-label="Medium and on" defaultChecked />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with a label</h2>
          <div className="flex items-center gap-2">
            <Switch id="switch-wifi" checked={wifi} onCheckedChange={setWifi} />
            <Label htmlFor="switch-wifi">
              Wi-Fi is {wifi ? "on" : "off"} (htmlFor, controlled)
            </Label>
          </div>
          <Label>
            <Switch defaultChecked />
            Bluetooth (wrapped)
          </Label>
          <Label>
            Airplane mode (label first)
            <Switch />
          </Label>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">settings rows, label first</h2>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="switch-lock-sync">Lock sync settings</Label>
            <Switch id="switch-lock-sync" checked={syncLocked} onCheckedChange={setSyncLocked} />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="switch-sync" disabled={syncLocked}>
              Sync over cellular
            </Label>
            <Switch id="switch-sync" disabled={syncLocked} />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="switch-sync-photos" disabled={syncLocked}>
              Include photos
            </Label>
            <Checkbox id="switch-sync-photos" disabled={syncLocked} defaultChecked />
          </div>
          <Field orientation="horizontal" disabled={syncLocked}>
            <FieldLabel>Back up over cellular (field)</FieldLabel>
            <Switch />
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a field</h2>
          <Field orientation="horizontal">
            <Switch />
            <FieldLabel>Email me product updates</FieldLabel>
            <FieldDescription>About once a month. Unsubscribe anytime.</FieldDescription>
          </Field>
          <Field orientation="horizontal">
            <Switch size="sm" />
            <FieldLabel>Compact mode</FieldLabel>
            <FieldDescription>Show more rows on each screen.</FieldDescription>
          </Field>
          <Field orientation="horizontal" invalid>
            <Switch />
            <FieldLabel>I agree to the terms</FieldLabel>
            <FieldError>You need to accept the terms to continue.</FieldError>
          </Field>
          <Field orientation="horizontal" disabled>
            <Switch defaultChecked />
            <FieldLabel>Share usage data</FieldLabel>
            <FieldDescription>Managed by your organization.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Two-factor authentication (vertical)</FieldLabel>
            <Switch />
            <FieldDescription>Ask for a code when you sign in.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">settings rows</h2>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const on = ["notifications", "sounds", "badges"].filter((name) => data.has(name));
              setSettings(on.join(", ") || "nothing");
            }}
          >
            <FieldSet>
              <FieldLegend variant="label">Notifications</FieldLegend>
              <FieldGroup>
                <Field orientation="horizontal" name="notifications">
                  <FieldLabel>Allow notifications</FieldLabel>
                  <Switch defaultChecked />
                  <FieldDescription>Alerts, sounds and badges on this device.</FieldDescription>
                </Field>
                <Field orientation="horizontal" name="sounds">
                  <FieldLabel>Sounds</FieldLabel>
                  <Switch />
                </Field>
                <Field orientation="horizontal" name="badges" invalid>
                  <FieldLabel>Badges</FieldLabel>
                  <Switch defaultChecked />
                  <FieldError>Badges need notifications to be allowed.</FieldError>
                </Field>
              </FieldGroup>
            </FieldSet>
            <div className="flex items-center gap-3">
              <Button type="submit" variant="outline">
                Submit
              </Button>
              <output className="text-sm text-muted-foreground">
                {settings && `Submitted: ${settings}`}
              </output>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled field set</h2>
          <FieldSet disabled>
            <FieldLegend variant="label">Privacy</FieldLegend>
            <FieldGroup>
              <Field orientation="horizontal">
                <FieldLabel>Location services</FieldLabel>
                <Switch defaultChecked />
                <FieldDescription>Managed by your organization.</FieldDescription>
              </Field>
              <Field orientation="horizontal">
                <FieldLabel>Personalized ads</FieldLabel>
                <Switch />
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>
      </section>
      <h1 className="text-3xl font-semibold tracking-tight">Radio Group</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">states</h2>
          <RadioGroup aria-label="States" defaultValue="checked" className="flex-row">
            <RadioGroupItem value="unchecked" aria-label="Unchecked" />
            <RadioGroupItem value="checked" aria-label="Checked" />
          </RadioGroup>
          <RadioGroup aria-label="Invalid" aria-invalid defaultValue="checked" className="flex-row">
            <RadioGroupItem value="unchecked" aria-label="Invalid" />
            <RadioGroupItem value="checked" aria-label="Invalid and checked" />
          </RadioGroup>
          <RadioGroup aria-label="Disabled" disabled defaultValue="checked" className="flex-row">
            <RadioGroupItem value="unchecked" aria-label="Disabled" />
            <RadioGroupItem value="checked" aria-label="Disabled and checked" />
          </RadioGroup>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with a label</h2>
          <RadioGroup aria-label="Plan" value={plan} onValueChange={setPlan}>
            <div className="flex items-center gap-2">
              <RadioGroupItem id="radio-free" value="free" />
              <Label htmlFor="radio-free">Free (htmlFor)</Label>
            </div>
            <Label>
              <RadioGroupItem value="pro" />
              Pro (wrapped)
            </Label>
            <Label>
              <RadioGroupItem value="enterprise" disabled />
              Enterprise (disabled)
            </Label>
          </RadioGroup>
          <p className="text-sm text-muted-foreground">Controlled value: {plan ?? "none"}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a row</h2>
          <RadioGroup aria-label="Size" defaultValue="md" className="flex-row">
            <Label>
              <RadioGroupItem value="sm" />
              Small
            </Label>
            <Label>
              <RadioGroupItem value="md" />
              Medium
            </Label>
            <Label>
              <RadioGroupItem value="lg" />
              Large
            </Label>
          </RadioGroup>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">group in a field set</h2>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const value = new FormData(event.currentTarget).get("shipping");
              setShipping(typeof value === "string" ? value : "nothing");
            }}
          >
            <FieldSet>
              <FieldLegend variant="label">Shipping</FieldLegend>
              <FieldDescription>Arrival times are estimates.</FieldDescription>
              <RadioGroup name="shipping" defaultValue="standard">
                <Field orientation="horizontal">
                  <RadioGroupItem value="standard" />
                  <FieldLabel>Standard</FieldLabel>
                  <FieldDescription>Free, in 4 to 6 business days.</FieldDescription>
                </Field>
                <Field orientation="horizontal">
                  <RadioGroupItem value="express" />
                  <FieldLabel>Express</FieldLabel>
                  <FieldDescription>$9, in 1 to 2 business days.</FieldDescription>
                </Field>
                <Field orientation="horizontal" disabled>
                  <RadioGroupItem value="same-day" />
                  <FieldLabel>Same day</FieldLabel>
                  <FieldDescription>Not available at your address.</FieldDescription>
                </Field>
              </RadioGroup>
            </FieldSet>
            <div className="flex items-center gap-3">
              <Button type="submit" variant="outline">
                Submit
              </Button>
              <output className="text-sm text-muted-foreground">
                {shipping && `Submitted: ${shipping}`}
              </output>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">invalid field set</h2>
          <FieldSet>
            <FieldLegend variant="label">Payment method</FieldLegend>
            <Field invalid>
              <RadioGroup defaultValue="card">
                <Label>
                  <RadioGroupItem value="card" />
                  Card
                </Label>
                <Label>
                  <RadioGroupItem value="paypal" />
                  PayPal
                </Label>
              </RadioGroup>
              <FieldError>Your card was declined. Choose another method.</FieldError>
            </Field>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled field set</h2>
          <FieldSet disabled>
            <FieldLegend variant="label">Billing cycle</FieldLegend>
            <RadioGroup defaultValue="monthly">
              <Label>
                <RadioGroupItem value="monthly" />
                Monthly
              </Label>
              <Label>
                <RadioGroupItem value="yearly" />
                Yearly
              </Label>
            </RadioGroup>
          </FieldSet>
        </div>
      </section>

      <h1 className="text-3xl font-semibold tracking-tight">Choice card</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">radio cards</h2>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setCompute(String(new FormData(event.currentTarget).get("compute-plan")));
            }}
          >
            <FieldSet>
              <FieldLegend variant="label">Plan</FieldLegend>
              <FieldDescription>Change it any time.</FieldDescription>
              <RadioGroup name="compute-plan" defaultValue="pro">
                {plans.map((item) => (
                  <FieldLabel key={item.value}>
                    <Field orientation="horizontal" disabled={item.value === "enterprise"}>
                      <FieldContent>
                        <FieldTitle>{item.title}</FieldTitle>
                        <FieldDescription>{item.description}</FieldDescription>
                      </FieldContent>
                      <RadioGroupItem value={item.value} />
                    </Field>
                  </FieldLabel>
                ))}
              </RadioGroup>
            </FieldSet>
            <div className="flex items-center gap-3">
              <Button type="submit">Submit</Button>
              <output className="text-sm text-muted-foreground">
                {compute && `Submitted: ${compute}`}
              </output>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">checkbox cards</h2>
          <FieldSet>
            <FieldLegend variant="label">Notify me about</FieldLegend>
            <CheckboxGroup name="card-notify" defaultValue={["mentions"]}>
              <FieldLabel>
                <Field orientation="horizontal">
                  <Checkbox value="mentions" />
                  <FieldContent>
                    <FieldTitle>Mentions</FieldTitle>
                    <FieldDescription>When someone mentions you in a comment.</FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
              <FieldLabel>
                <Field orientation="horizontal">
                  <Checkbox value="follows" />
                  <FieldContent>
                    <FieldTitle>New followers</FieldTitle>
                    <FieldDescription>When someone follows you.</FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
            </CheckboxGroup>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">invalid</h2>
          <FieldLabel>
            <Field orientation="horizontal" invalid>
              <Checkbox />
              <FieldContent>
                <FieldTitle>Accept the terms</FieldTitle>
                <FieldDescription>You agree to our terms of service.</FieldDescription>
                <FieldError>Accept the terms to continue.</FieldError>
              </FieldContent>
            </Field>
          </FieldLabel>
          <FieldSet>
            <FieldLegend variant="label">Region</FieldLegend>
            <RadioGroup aria-invalid defaultValue="eu">
              <FieldLabel>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>Europe</FieldTitle>
                    <FieldDescription>Frankfurt. At capacity.</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="eu" />
                </Field>
              </FieldLabel>
              <FieldLabel>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>United States</FieldTitle>
                    <FieldDescription>Virginia.</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="us" />
                </Field>
              </FieldLabel>
            </RadioGroup>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled field set</h2>
          <FieldSet disabled>
            <FieldLegend variant="label">Billing cycle</FieldLegend>
            <RadioGroup defaultValue="monthly">
              <FieldLabel>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>Monthly</FieldTitle>
                    <FieldDescription>Billed every month.</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="monthly" />
                </Field>
              </FieldLabel>
              <FieldLabel>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>Yearly</FieldTitle>
                    <FieldDescription>Two months free.</FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="yearly" />
                </Field>
              </FieldLabel>
            </RadioGroup>
          </FieldSet>
        </div>
      </section>
      <h1 className="text-3xl font-semibold tracking-tight">Password Input</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <PasswordInput aria-label="Password" placeholder="Your password" />
          <PasswordInput aria-label="Shown password" defaultValue="hunter2" defaultVisible />
          <PasswordInput aria-label="Wrong password" defaultValue="hunter2" aria-invalid />
          <PasswordInput aria-label="Locked password" defaultValue="hunter2" disabled />
          <PasswordInput aria-label="Saved password" defaultValue="hunter2" readOnly />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a field</h2>
          <Field>
            <FieldLabel>New password</FieldLabel>
            <PasswordInput autoComplete="new-password" placeholder="At least 12 characters" />
            <FieldDescription>Use a passphrase you don't use anywhere else.</FieldDescription>
          </Field>
          <Field invalid>
            <FieldLabel>Current password</FieldLabel>
            <PasswordInput defaultValue="hunter2" />
            <FieldError>That password is incorrect.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Recovery key</FieldLabel>
            <PasswordInput defaultValue="roop-recovery-key" />
            <FieldDescription>Ask your admin to reset it.</FieldDescription>
          </Field>
        </div>
      </section>

      <h1 className="text-3xl font-semibold tracking-tight">OTP input</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <OtpCode aria-label="Verification code" />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">four digits, no separator</h2>
          <OtpInput maxLength={4} aria-label="PIN">
            <OtpInputGroup>
              <OtpInputSlot index={0} />
              <OtpInputSlot index={1} />
              <OtpInputSlot index={2} />
              <OtpInputSlot index={3} />
            </OtpInputGroup>
          </OtpInput>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">letters and digits</h2>
          <OtpCode aria-label="Recovery code" pattern="alphanumeric" />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a form</h2>
          <OtpForm />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">field</h2>
          <Field>
            <FieldLabel>Verification code</FieldLabel>
            <OtpCode />
            <FieldDescription>We sent a 6-digit code to your phone.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">invalid</h2>
          <Field invalid>
            <FieldLabel>Verification code</FieldLabel>
            <OtpCode defaultValue="123456" />
            <FieldError>That code has expired. Request a new one.</FieldError>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled</h2>
          <Field disabled>
            <FieldLabel>Verification code</FieldLabel>
            <OtpCode defaultValue="482" />
            <FieldDescription>Request a code first.</FieldDescription>
          </Field>
        </div>
      </section>

      <h1 className="text-3xl font-semibold tracking-tight">Number input</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <NumberInput defaultValue={1}>
            <NumberInputGroup>
              <NumberInputDecrement />
              <NumberInputControl aria-label="Quantity" />
              <NumberInputIncrement />
            </NumberInputGroup>
          </NumberInput>
          <NumberInput defaultValue={3} className="w-32">
            <NumberInputGroup>
              <NumberInputDecrement />
              <NumberInputControl aria-label="Copies" />
              <NumberInputIncrement />
            </NumberInputGroup>
          </NumberInput>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">buttons at the end</h2>
          <NumberInput defaultValue={16} min={8} max={72} wheel>
            <NumberInputGroup>
              <NumberInputControl aria-label="Font size" />
              <NumberInputDecrement />
              <NumberInputIncrement />
            </NumberInputGroup>
          </NumberInput>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">min, max and step</h2>
          <Field>
            <FieldLabel>Guests</FieldLabel>
            <NumberInput defaultValue={2} min={1} max={8}>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>Tables seat between 1 and 8 guests.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Hours</FieldLabel>
            <NumberInput defaultValue={1.5} min={0} max={24} step={0.25} largeStep={1}>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>Quarter hours. Hold Shift to step by a whole hour.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">format</h2>
          <Field>
            <FieldLabel>Price</FieldLabel>
            <NumberInput
              defaultValue={19.99}
              min={0}
              step={0.01}
              format={{ style: "currency", currency: "USD" }}
            >
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
          </Field>
          <Field>
            <FieldLabel>Discount</FieldLabel>
            <NumberInput defaultValue={0.15} min={0} max={1} format={{ style: "percent" }}>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
          </Field>
          <Field>
            <FieldLabel>Weight</FieldLabel>
            <NumberInput
              defaultValue={2.5}
              min={0}
              step={0.1}
              format={{ style: "unit", unit: "kilogram" }}
            >
              <NumberInputGroup>
                <NumberInputControl />
                <NumberInputDecrement />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            invalid, disabled, read-only
          </h2>
          <Field invalid>
            <FieldLabel>Seats</FieldLabel>
            <NumberInput defaultValue={12}>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
            <FieldError>Only 10 seats are left.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Tickets</FieldLabel>
            <NumberInput defaultValue={3}>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>Sold out. You can't change the quantity.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Seats included</FieldLabel>
            <NumberInput defaultValue={5} readOnly>
              <NumberInputGroup>
                <NumberInputDecrement />
                <NumberInputControl />
                <NumberInputIncrement />
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>Set by your plan.</FieldDescription>
          </Field>
        </div>
      </section>
      <h1 className="text-3xl font-semibold tracking-tight">Rating</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">default</h2>
          <Rating aria-label="Rating" />
          <Rating aria-label="Rating with a score" defaultValue={3} />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">sizes</h2>
          {ratingSizes.map((size) => (
            <Rating key={size} aria-label={`Rating, ${size}`} size={size} defaultValue={4} />
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">half stars</h2>
          <Rating aria-label="Half-star rating" step={0.5} defaultValue={3.5} />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            ten, looping and deselectable
          </h2>
          <Rating
            aria-label="Difficulty"
            max={10}
            loop
            deselectable
            defaultValue={6}
            getValueLabel={(value, max) => `${value} of ${max}`}
          />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">custom icon</h2>
          <Rating aria-label="Love it" defaultValue={2} size="lg">
            <RatingItem>
              <HeartIcon />
            </RatingItem>
          </Rating>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">read-only average</h2>
          <div className="flex items-center gap-2">
            <Rating
              value={4.2}
              readOnly
              size="sm"
              getValueLabel={(value, max) => `Rated ${value} out of ${max}`}
            />
            <span className="text-sm text-muted-foreground">4.2 (128 reviews)</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">disabled and invalid</h2>
          <Rating aria-label="Disabled rating" defaultValue={2} disabled />
          <Rating aria-label="Invalid rating" defaultValue={2} aria-invalid />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a form</h2>
          <RatingForm />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">field</h2>
          <Field invalid>
            <FieldLabel>Cleanliness</FieldLabel>
            <Rating defaultValue={1} />
            <FieldError>Tell us what could be cleaner.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Check-in</FieldLabel>
            <Rating defaultValue={4} />
            <FieldDescription>You can rate check-in after your stay.</FieldDescription>
          </Field>
        </div>
      </section>

      <h1 className="text-3xl font-semibold tracking-tight">Slider</h1>

      <section className="flex max-w-sm flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">single value and range</h2>
          <Slider defaultValue={50} thumbLabels={["Volume"]} />
          <Slider defaultValue={[25, 75]} thumbLabels={["Minimum", "Maximum"]} />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with a value</h2>
          <Field>
            <Slider defaultValue={0.3} min={0} max={1} step={0.01} format={{ style: "percent" }}>
              <div className="flex items-center justify-between">
                <FieldLabel>Opacity</FieldLabel>
                <SliderValue />
              </div>
              <SliderControl>
                <SliderTrack>
                  <SliderIndicator />
                  <SliderThumb />
                </SliderTrack>
              </SliderControl>
            </Slider>
          </Field>
          <Field>
            <Slider
              defaultValue={[200, 800]}
              max={1000}
              step={10}
              format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
            >
              <div className="flex items-center justify-between">
                <FieldLabel>Price</FieldLabel>
                <SliderValue />
              </div>
              <SliderControl>
                <SliderTrack>
                  <SliderIndicator />
                  <SliderThumb index={0} aria-label="Minimum price" />
                  <SliderThumb index={1} aria-label="Maximum price" />
                </SliderTrack>
              </SliderControl>
            </Slider>
            <FieldDescription>Per night, in steps of $10.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">min, max and step</h2>
          <Field>
            <FieldLabel>Rating</FieldLabel>
            <Slider defaultValue={3} min={1} max={5} />
            <FieldDescription>From 1 to 5.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Temperature</FieldLabel>
            <Slider defaultValue={20} min={16} max={28} step={0.5} largeStep={2} />
            <FieldDescription>Half degrees. Page Up and Down move 2 degrees.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Group size</FieldLabel>
            <Slider
              defaultValue={[4, 12]}
              min={2}
              max={20}
              minStepsBetweenThumbs={2}
              thumbLabels={["Smallest group", "Largest group"]}
            />
            <FieldDescription>At least 2 apart.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">vertical</h2>
          <div className="flex h-40 gap-6">
            <Slider orientation="vertical" defaultValue={70} thumbLabels={["Bass"]} />
            <Slider orientation="vertical" defaultValue={45} thumbLabels={["Mid"]} />
            <Slider orientation="vertical" defaultValue={60} thumbLabels={["Treble"]} />
            <Slider
              orientation="vertical"
              defaultValue={[30, 80]}
              thumbLabels={["Low cut", "High cut"]}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            invalid, disabled, read-only
          </h2>
          <Field invalid>
            <FieldLabel>Volume</FieldLabel>
            <Slider defaultValue={95} />
            <FieldError>That's too loud for night mode.</FieldError>
          </Field>
          <Field invalid>
            <FieldLabel>Budget</FieldLabel>
            <Slider defaultValue={[10, 90]} thumbLabels={["Minimum budget", "Maximum budget"]} />
            <FieldError>Pick a narrower range.</FieldError>
          </Field>
          <Field disabled>
            <FieldLabel>Brightness</FieldLabel>
            <Slider defaultValue={40} />
            <FieldDescription>Set automatically.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Storage</FieldLabel>
            <Slider defaultValue={64} readOnly />
            <FieldDescription>Set by your plan.</FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">in a form</h2>
          <SliderForm />
        </div>
      </section>
      <h1 className="text-3xl font-semibold tracking-tight">Card</h1>

      <section className="flex flex-col gap-10">
        <div className="flex max-w-sm flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">sign-in form</h2>
          <Card role="region" aria-labelledby="card-sign-in-title">
            <CardHeader>
              <CardTitle id="card-sign-in-title">Sign in to your account</CardTitle>
              <CardDescription>Enter your work email and password.</CardDescription>
              <CardAction>
                <Button variant="link" size="sm">
                  Sign up
                </Button>
              </CardAction>
            </CardHeader>
            <form className="flex flex-col gap-6" onSubmit={(event) => event.preventDefault()}>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel>Email</FieldLabel>
                    <Input type="email" placeholder="you@example.com" required />
                  </Field>
                  <Field>
                    <FieldLabel>Password</FieldLabel>
                    <PasswordInput required />
                  </Field>
                </FieldGroup>
              </CardContent>
              <CardFooter className="flex-col">
                <Button type="submit" className="w-full">
                  Sign in
                </Button>
                <Button type="button" variant="outline" className="w-full">
                  Continue with SSO
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>

        <div className="flex max-w-md flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">with an action</h2>
          <Card
            role="region"
            aria-labelledby="card-team-title"
            aria-describedby="card-team-description"
          >
            <CardHeader>
              <CardTitle id="card-team-title">
                <h3>Team members</h3>
              </CardTitle>
              <CardDescription id="card-team-description">
                Invite people to collaborate on this project.
              </CardDescription>
              <CardAction>
                <Button variant="outline" size="sm">
                  Invite
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-4">
                {members.map((member) => (
                  <li key={member.email} className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-medium">{member.name}</span>
                      <span className="truncate text-sm text-muted-foreground">{member.email}</span>
                    </div>
                    <span className="shrink-0 text-sm text-muted-foreground">{member.role}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">stats</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardHeader>
                  <CardDescription>{stat.label}</CardDescription>
                  <div className="text-2xl font-semibold tabular-nums">{stat.value}</div>
                </CardHeader>
                <CardFooter>
                  <p className="text-sm text-muted-foreground">{stat.change}</p>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex max-w-md flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            settings, bordered header and footer
          </h2>
          <Card role="region" aria-labelledby="card-notifications-title">
            <CardHeader bordered>
              <CardTitle id="card-notifications-title">Notifications</CardTitle>
              <CardDescription>Choose what we email you about.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel>Comments</FieldLabel>
                    <FieldDescription>When someone replies to your comment.</FieldDescription>
                  </FieldContent>
                  <Switch defaultChecked />
                </Field>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel>Mentions</FieldLabel>
                    <FieldDescription>When someone mentions you.</FieldDescription>
                  </FieldContent>
                  <Switch defaultChecked />
                </Field>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel>Product updates</FieldLabel>
                    <FieldDescription>News about features and releases.</FieldDescription>
                  </FieldContent>
                  <Switch />
                </Field>
              </FieldGroup>
            </CardContent>
            <CardFooter bordered className="justify-end">
              <Button variant="outline">Cancel</Button>
              <Button>Save</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="flex max-w-xs flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">small</h2>
          <Card size="sm">
            <CardHeader>
              <CardTitle>Storage</CardTitle>
              <CardDescription>6.2 GB of 10 GB used.</CardDescription>
              <CardAction>
                <Button variant="ghost" size="sm">
                  Manage
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <Slider defaultValue={62} readOnly thumbLabels={["Storage used"]} />
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" className="w-full">
                Upgrade plan
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </main>
  );
}

function OtpCode(props: Omit<React.ComponentProps<typeof OtpInput>, "children">) {
  return (
    <OtpInput maxLength={6} {...props}>
      <OtpInputGroup>
        <OtpInputSlot index={0} />
        <OtpInputSlot index={1} />
        <OtpInputSlot index={2} />
      </OtpInputGroup>
      <OtpInputSeparator />
      <OtpInputGroup>
        <OtpInputSlot index={3} />
        <OtpInputSlot index={4} />
        <OtpInputSlot index={5} />
      </OtpInputGroup>
    </OtpInput>
  );
}

function OtpForm() {
  const [code, setCode] = useState("");
  const [submitted, setSubmitted] = useState<string>();
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("otp-code")));
      }}
    >
      <Field>
        <FieldLabel>Sign-in code</FieldLabel>
        <OtpCode name="otp-code" required value={code} onValueChange={(next) => setCode(next)} />
        <FieldDescription>{code.length} of 6 digits entered.</FieldDescription>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Verify</Button>
        <output className="text-sm text-muted-foreground">
          {submitted && `Submitted: ${submitted}`}
        </output>
      </div>
    </form>
  );
}

const ratingSizes = ["sm", "md", "lg"] as const;

function RatingForm() {
  const [submitted, setSubmitted] = useState<string>();
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("stay")));
      }}
    >
      <Field>
        <FieldLabel>Rate your stay</FieldLabel>
        <Rating name="stay" step={0.5} required />
        <FieldDescription>Your host sees this.</FieldDescription>
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Send review</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
        <output className="text-sm text-muted-foreground">
          {submitted && `Submitted: ${submitted}`}
        </output>
      </div>
    </form>
  );
}

function HeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
    </svg>
  );
}

function SliderForm() {
  const [volume, setVolume] = useState(40);
  const [submitted, setSubmitted] = useState<string>();
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSubmitted(`volume=${data.get("volume")}, price=${data.get("price")}`);
      }}
    >
      <Field name="volume">
        <FieldLabel>Volume</FieldLabel>
        {/* A controlled slider keeps its value on reset unless it has a defaultValue too. */}
        <Slider value={volume} defaultValue={40} onValueChange={setVolume} />
        <FieldDescription>{volume}%</FieldDescription>
      </Field>
      <Field name="price">
        <FieldLabel>Price</FieldLabel>
        <Slider
          defaultValue={[200, 800]}
          max={1000}
          step={10}
          thumbLabels={["Minimum price", "Maximum price"]}
        />
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit">Save</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
        <output className="text-sm text-muted-foreground">
          {submitted && `Submitted: ${submitted}`}
        </output>
      </div>
    </form>
  );
}
