"use client";

import { Button, Field, FieldDescription, FieldError, FieldLabel, Input, Spinner } from "@roop/ui";
import { type FormEvent, useState } from "react";
import { parseTheme } from "@/lib/parse-theme";
import { findTheme, loadTheme, setTheme } from "@/lib/theme";

// Adds a theme from a tweakcn link or a shadcn preset, and wears it.
export function AddTheme() {
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  async function add(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    setDone("");
    const id = parseTheme(text);
    if (!id) {
      setError("Paste a tweakcn link or a shadcn preset.");
      return;
    }
    setError("");
    setPending(true);
    try {
      const had = findTheme(id) !== undefined;
      const theme = await loadTheme(id);
      setTheme(theme);
      setText("");
      setDone(had ? `${theme.name} was already here.` : `Added ${theme.name}.`);
      // Its card may be new, so wait for it.
      requestAnimationFrame(() => {
        document.querySelector(`label[data-theme="${id}"]`)?.scrollIntoView({ block: "nearest" });
      });
    } catch {
      setError("Couldn’t find a theme there.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form noValidate onSubmit={add} className="w-full max-w-md">
      <Field invalid={error !== ""}>
        <FieldLabel>Add a theme</FieldLabel>
        <div className="flex gap-2">
          <Input
            value={text}
            onValueChange={(next) => {
              setText(next);
              setError("");
              setDone("");
            }}
            placeholder="tweakcn.com/themes/…"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
          <Button type="submit" disabled={pending} focusableWhenDisabled>
            {pending ? <Spinner aria-hidden="true" /> : null}
            {pending ? "Adding…" : "Add"}
          </Button>
        </div>
        {/* One line whatever it says, so the cards below stay where they are. */}
        <div aria-live="polite" className="min-h-5.25">
          {error ? (
            <FieldError>{error}</FieldError>
          ) : (
            <FieldDescription>{done || "A tweakcn link or a shadcn preset."}</FieldDescription>
          )}
        </div>
      </Field>
    </form>
  );
}
