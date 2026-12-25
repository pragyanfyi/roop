import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "./alert";
import { Button } from "./button";

const parts = [
  ["alert", Alert],
  ["alert-title", AlertTitle],
  ["alert-description", AlertDescription],
  ["alert-action", AlertAction],
] as const;

// The `alert-layout` utility in styles.css sizes the columns; jsdom can't, so check it in a browser.
describe("Alert", () => {
  it("is an alert holding its title, description and action", () => {
    render(
      <Alert>
        <AlertTitle>Update available</AlertTitle>
        <AlertDescription>Restart to finish installing it.</AlertDescription>
        <AlertAction>
          <Button size="sm">Restart</Button>
        </AlertAction>
      </Alert>,
    );
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Update available");
    expect(alert).toHaveTextContent("Restart to finish installing it.");
    expect(alert).toContainElement(screen.getByRole("button", { name: "Restart" }));
  });

  it.each(parts)("%s merges className and forwards props and ref", (slot, Part) => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Part ref={ref} id={`${slot}-id`} className="mt-2" title={slot}>
        Part
      </Part>,
    );
    const element = ref.current;
    expect(element).toBeInstanceOf(HTMLDivElement);
    expect(element).toHaveAttribute("data-slot", slot);
    expect(element).toHaveAttribute("id", `${slot}-id`);
    expect(element).toHaveAttribute("title", slot);
    expect(element).toHaveClass("mt-2");
  });

  it("only the alert has a role, and it can be changed or removed", () => {
    const { rerender } = render(
      <Alert data-testid="alert">
        <AlertTitle data-testid="title">Saved</AlertTitle>
      </Alert>,
    );
    const alert = screen.getByTestId("alert");
    expect(alert).toHaveAttribute("role", "alert");
    expect(screen.getByTestId("title")).not.toHaveAttribute("role");

    rerender(<Alert data-testid="alert" role="status" />);
    expect(alert).toHaveAttribute("role", "status");

    rerender(<Alert data-testid="alert" role={undefined} />);
    expect(alert).not.toHaveAttribute("role");
  });

  it("defaults to the default variant and reflects destructive", () => {
    const { rerender } = render(<Alert />);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveAttribute("data-variant", "default");
    expect(alert).toHaveClass("bg-card", "text-card-foreground");

    rerender(<Alert variant="destructive" />);
    expect(alert).toHaveAttribute("data-variant", "destructive");
    expect(alert).toHaveClass("bg-destructive/5", "border-destructive/30");
    expect(alert).not.toHaveClass("bg-card");
  });

  it("lets className override the part's own classes", () => {
    render(<Alert className="px-6" />);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveClass("px-6");
    expect(alert).not.toHaveClass("px-4");
  });

  it("holds a heading inside AlertTitle", () => {
    render(
      <Alert>
        <AlertTitle>
          <h2>Payment failed</h2>
        </AlertTitle>
      </Alert>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Payment failed" })).toBeInTheDocument();
  });
});
