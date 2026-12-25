import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardFrame,
  CardHeader,
  CardTitle,
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Input,
  PasswordInput,
  Slider,
  Switch,
} from "@roop/ui";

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

export function CardDemo() {
  return (
    <>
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

        <div className="flex max-w-md flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">framed</h2>
          <CardFrame>
            <CardHeader>
              <CardTitle>Usage</CardTitle>
              <CardDescription>This billing period.</CardDescription>
            </CardHeader>
            <Card>
              <CardContent>
                <Slider defaultValue={62} readOnly thumbLabels={["Requests used"]} />
              </CardContent>
            </Card>
            <CardFooter>
              <p className="text-sm text-muted-foreground">Resets on January 1.</p>
            </CardFooter>
          </CardFrame>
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
    </>
  );
}
