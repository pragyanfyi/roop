import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardFrame,
  CardHeader,
  CardTitle,
} from "./card";
import { Field, FieldLabel } from "./field";
import { Input } from "./input";
import { PasswordInput } from "./password-input";

const parts = [
  ["card", Card],
  ["card-frame", CardFrame],
  ["card-header", CardHeader],
  ["card-title", CardTitle],
  ["card-description", CardDescription],
  ["card-action", CardAction],
  ["card-content", CardContent],
  ["card-footer", CardFooter],
] as const;

describe("Card", () => {
  it("renders every part as a plain div with its data-slot", () => {
    render(
      <CardFrame data-testid="card-frame">
        <Card data-testid="card">
          <CardHeader data-testid="card-header">
            <CardTitle data-testid="card-title">Title</CardTitle>
            <CardDescription data-testid="card-description">Description</CardDescription>
            <CardAction data-testid="card-action">Action</CardAction>
          </CardHeader>
          <CardContent data-testid="card-content">Content</CardContent>
          <CardFooter data-testid="card-footer">Footer</CardFooter>
        </Card>
      </CardFrame>,
    );
    for (const [slot] of parts) {
      const element = screen.getByTestId(slot);
      expect(element.tagName).toBe("DIV");
      expect(element).toHaveAttribute("data-slot", slot);
      expect(element).not.toHaveAttribute("role");
    }
    const card = screen.getByTestId("card");
    expect(card).toHaveClass("bg-card", "text-card-foreground", "border", "rounded-xl");
    expect(screen.getByTestId("card-description")).toHaveClass("text-muted-foreground");
  });

  it.each(parts)("%s merges className and forwards props and ref", (slot, Part) => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Part ref={ref} id={`${slot}-id`} className="mt-2" aria-hidden title={slot}>
        Part
      </Part>,
    );
    const element = ref.current;
    expect(element).toBeInstanceOf(HTMLDivElement);
    expect(element).toHaveAttribute("data-slot", slot);
    expect(element).toHaveAttribute("id", `${slot}-id`);
    expect(element).toHaveAttribute("title", slot);
    expect(element).toHaveAttribute("aria-hidden", "true");
    expect(element).toHaveClass("mt-2");
  });

  it("lets className override the part's own classes", () => {
    render(<CardContent data-testid="content" className="px-0" />);
    const content = screen.getByTestId("content");
    expect(content).toHaveClass("px-0");
    expect(content).not.toHaveClass("px-6");
  });

  it("defaults to size md and reflects size", () => {
    const { rerender } = render(<Card data-testid="card" />);
    const card = screen.getByTestId("card");
    expect(card).toHaveAttribute("data-size", "md");
    expect(card).toHaveClass("gap-6", "py-6");

    rerender(<Card data-testid="card" size="sm" />);
    expect(card).toHaveAttribute("data-size", "sm");
    expect(card).toHaveClass("gap-4", "py-4");
    expect(card).not.toHaveClass("py-6");
  });

  it("places CardAction in the header's second column across the title and description", () => {
    render(
      <Card>
        <CardHeader data-testid="header">
          <CardTitle>Team</CardTitle>
          <CardDescription>Invite people to your workspace.</CardDescription>
          <CardAction data-testid="action">
            <Button size="sm">Invite</Button>
          </CardAction>
        </CardHeader>
      </Card>,
    );
    expect(screen.getByTestId("header")).toHaveClass("grid", "grid-cols-1");
    const action = screen.getByTestId("action");
    expect(action).toHaveClass("col-start-2", "row-start-1", "row-span-2", "justify-self-end");
    expect(action).toContainElement(screen.getByRole("button", { name: "Invite" }));
  });

  it("borders the header and footer with `bordered` and pads the bordered side", () => {
    const { rerender } = render(
      <Card>
        <CardHeader data-testid="header" />
        <CardFooter data-testid="footer" />
      </Card>,
    );
    const header = screen.getByTestId("header");
    const footer = screen.getByTestId("footer");
    expect(header).not.toHaveClass("border-b");
    expect(footer).not.toHaveClass("border-t");

    rerender(
      <Card>
        <CardHeader data-testid="header" bordered />
        <CardFooter data-testid="footer" bordered />
      </Card>,
    );
    expect(header).toHaveClass("border-b", "[.border-b]:pb-6");
    expect(footer).toHaveClass("border-t", "[.border-t]:-mb-6", "[.border-t]:bg-muted/50");
    expect(header).not.toHaveAttribute("bordered");
    expect(footer).not.toHaveAttribute("bordered");
  });

  it("can be labelled and described by its title and description", () => {
    render(
      <Card role="region" aria-labelledby="plan-title" aria-describedby="plan-description">
        <CardHeader>
          <CardTitle id="plan-title">Pro plan</CardTitle>
          <CardDescription id="plan-description">$20 per month for growing teams.</CardDescription>
        </CardHeader>
      </Card>,
    );
    const region = screen.getByRole("region", { name: "Pro plan" });
    expect(region).toHaveAccessibleDescription("$20 per month for growing teams.");
  });

  it("holds a heading inside CardTitle without changing the title", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle data-testid="title">
            <h2>Account</h2>
          </CardTitle>
        </CardHeader>
      </Card>,
    );
    const heading = screen.getByRole("heading", { level: 2, name: "Account" });
    expect(screen.getByTestId("title")).toContainElement(heading);
  });

  it("composes with a Field, Input, PasswordInput and Button in a form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      return Object.fromEntries(new FormData(event.currentTarget));
    });
    render(
      <Card role="region" aria-labelledby="sign-in-title">
        <CardHeader>
          <CardTitle id="sign-in-title">Sign in</CardTitle>
          <CardDescription>Use your work email.</CardDescription>
        </CardHeader>
        <form onSubmit={onSubmit}>
          <CardContent>
            <Field name="email">
              <FieldLabel>Email</FieldLabel>
              <Input type="email" />
            </Field>
            <Field name="password">
              <FieldLabel>Password</FieldLabel>
              <PasswordInput />
            </Field>
          </CardContent>
          <CardFooter>
            <Button type="submit">Sign in</Button>
          </CardFooter>
        </form>
      </Card>,
    );
    const region = screen.getByRole("region", { name: "Sign in" });
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(screen.getByLabelText("Password"), "hunter2");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(region).toContainElement(screen.getByLabelText("Email"));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.results[0]?.value).toEqual({
      email: "ada@example.com",
      password: "hunter2",
    });
  });
});
