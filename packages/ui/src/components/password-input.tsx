"use client";

import {
  PasswordInputControl as PasswordInputControlPrimitive,
  PasswordInput as PasswordInputPrimitive,
  PasswordInputToggle as PasswordInputTogglePrimitive,
} from "@ui-sdk/react/password-input";
import type * as React from "react";
import { cn } from "#/lib/utils";

type PasswordInputRootProps = React.ComponentProps<typeof PasswordInputPrimitive>;
type PasswordInputControlProps = React.ComponentProps<typeof PasswordInputControlPrimitive>;

type PasswordInputProps = Pick<
  PasswordInputRootProps,
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "visible"
  | "defaultVisible"
  | "onVisibleChange"
  | "autoComplete"
  | "name"
  | "form"
  | "required"
  | "disabled"
  | "readOnly"
  | "controller"
> &
  Omit<PasswordInputControlProps, "className" | "render"> & {
    /** Classes for the outer box, which draws the border and focus ring. */
    className?: string;
    /**
     * The toggle's name. It says what the button does and stays the same while `aria-pressed`
     * tells whether the password is shown.
     * @defaultValue "Show password"
     */
    toggleLabel?: string;
  };

// A password field with a button that shows and hides it. It looks like an InputGroup holding an
// Input, with the toggle styled like InputClear. Form options (value, visibility, name, disabled…)
// go to the root; everything else, like `placeholder`, `id` and `aria-*`, goes to the <input>.
// Inside a Field it takes the field's id, name, disabled state, label, description and
// `aria-invalid`, like Input does.
function PasswordInput({
  className,
  toggleLabel = "Show password",
  value,
  defaultValue,
  onValueChange,
  visible,
  defaultVisible,
  onVisibleChange,
  autoComplete,
  name,
  form,
  required,
  disabled,
  readOnly,
  controller,
  ...props
}: PasswordInputProps) {
  return (
    <PasswordInputPrimitive
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      visible={visible}
      defaultVisible={defaultVisible}
      onVisibleChange={onVisibleChange}
      autoComplete={autoComplete}
      name={name}
      form={form}
      required={required}
      disabled={disabled}
      readOnly={readOnly}
      controller={controller}
      className={cn(
        "flex h-9 w-full min-w-0 items-center gap-2 rounded-lg border border-input bg-clip-padding px-3 text-muted-foreground",
        "text-base shadow-xs md:text-sm dark:bg-input/30",
        "transition duration-(--duration-normal) ease-out",
        "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50",
        "has-[input[aria-invalid=true]]:border-destructive",
        "has-[input[aria-invalid=true]:focus-visible]:border-destructive",
        "has-[input[aria-invalid=true]:focus-visible]:ring-destructive/30",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
    >
      <PasswordInputControlPrimitive
        className={cn(
          "h-full min-w-0 flex-1 bg-transparent text-foreground outline-none",
          "placeholder:text-muted-foreground",
          "disabled:cursor-not-allowed",
        )}
        {...props}
      />
      <PasswordInputTogglePrimitive
        aria-label={toggleLabel}
        className={cn(
          "-mr-1.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground",
          "outline-none transition duration-(--duration-fast) ease-out",
          "hover:bg-accent hover:text-accent-foreground",
          "focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          "disabled:pointer-events-none",
          "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        )}
      >
        {(state) => (state.visible ? <EyeOffIcon /> : <EyeIcon />)}
      </PasswordInputTogglePrimitive>
    </PasswordInputPrimitive>
  );
}

function EyeIcon() {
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
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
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
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path d="m2 2 20 20" />
    </svg>
  );
}

export type { PasswordInputProps };
export { PasswordInput };
