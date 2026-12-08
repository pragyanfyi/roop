"use client";

import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  DatePickerClear as DatePickerClearPrimitive,
  DatePickerContent as DatePickerContentPrimitive,
  DatePickerHint as DatePickerHintPrimitive,
  DatePickerInput as DatePickerInputPrimitive,
  DatePickerPreset as DatePickerPresetPrimitive,
  DatePicker as DatePickerPrimitive,
  DatePickerTrigger as DatePickerTriggerPrimitive,
} from "@ui-sdk/react/date-picker";
import * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

// How many months the calendar shows, so DatePickerCalendar can draw a grid for each.
const MonthsContext = React.createContext(1);

type DatePickerProps = Omit<React.ComponentProps<typeof DatePickerPrimitive>, "className"> & {
  className?: string;
};

// Holds the value, an ISO date like "2026-10-16" (or a `[start, end]` pair with `mode="range"`),
// and submits it through hidden inputs. Without children it renders a group with the input (two in
// range mode) and the trigger, and the popup with its calendar. Inside a Field it takes the
// field's name and disabled state, and its input gets the label, description and `aria-invalid`.
function DatePicker({ className, months = 1, mode, children, ...props }: DatePickerProps) {
  return (
    <MonthsContext.Provider value={months}>
      <DatePickerPrimitive
        className={cn("flex w-full min-w-0 flex-col gap-2", className)}
        months={months}
        mode={mode}
        {...props}
      >
        {children ?? (
          <>
            <DatePickerGroup>
              <DatePickerInput />
              {mode === "range" && (
                <>
                  <DatePickerSeparator />
                  <DatePickerInput end />
                </>
              )}
              <DatePickerTrigger />
            </DatePickerGroup>
            <DatePickerContent />
          </>
        )}
      </DatePickerPrimitive>
    </MonthsContext.Provider>
  );
}

type DatePickerGroupProps = React.ComponentProps<"div">;

// The bordered box, like NumberInputGroup: it draws the border and the focus ring for the input(s)
// inside, and anchors the popup. Disabled, it fades its border; the inputs and buttons fade
// themselves, so nothing fades twice.
function DatePickerGroup({ className, ...props }: DatePickerGroupProps) {
  return (
    <div
      data-slot="date-picker-group"
      className={cn(
        "flex h-10 w-full min-w-0 items-center gap-1 rounded-lg border border-input ps-3 pe-1",
        "transition duration-(--duration-normal) ease-out",
        "has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring",
        "has-[input[aria-invalid=true]]:border-destructive",
        "has-[input[aria-invalid=true]:focus-visible]:ring-destructive/30",
        "has-[input:disabled]:cursor-not-allowed has-[input:disabled]:border-input/50",
        className,
      )}
      {...props}
    />
  );
}

type DatePickerInputProps = Omit<
  React.ComponentProps<typeof DatePickerInputPrimitive>,
  "className"
> & {
  className?: string;
};

// A text field that reads a date typed in the page's language (`10/16/2026`, `Oct 16 2026`) on
// Enter or blur, and shows the value formatted. Alt+ArrowDown opens the calendar. `end` makes it a
// range's end.
function DatePickerInput({ className, ...props }: DatePickerInputProps) {
  return (
    <DatePickerInputPrimitive
      className={cn(
        "h-full w-full min-w-0 flex-1 bg-transparent text-sm text-foreground tabular-nums",
        "outline-none placeholder:text-muted-foreground",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

type DatePickerSeparatorProps = React.ComponentProps<"span">;

// The dash between a range's start and end inputs.
function DatePickerSeparator({ className, children, ...props }: DatePickerSeparatorProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="date-picker-separator"
      className={cn("shrink-0 px-1 text-sm text-muted-foreground", className)}
      {...props}
    >
      {children ?? "–"}
    </span>
  );
}

const iconButtonClasses = cn(
  buttonVariants({ variant: "ghost", size: "icon" }),
  "size-8 rounded-md text-muted-foreground hover:text-foreground",
);

type DatePickerTriggerProps = Omit<
  React.ComponentProps<typeof DatePickerTriggerPrimitive>,
  "className"
> & {
  className?: string;
};

// A ghost icon Button that opens and closes the calendar. It's named "Choose date" and the date
// chosen; pass `aria-label` in another language.
function DatePickerTrigger({ className, children, ...props }: DatePickerTriggerProps) {
  return (
    <DatePickerTriggerPrimitive className={cn(iconButtonClasses, className)} {...props}>
      {children ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M3 10h18M8 2v4M16 2v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </DatePickerTriggerPrimitive>
  );
}

type DatePickerClearProps = Omit<
  React.ComponentProps<typeof DatePickerClearPrimitive>,
  "className"
> & {
  className?: string;
};

// A ghost icon Button that clears the value and focuses the input. It hides while there's nothing
// to clear.
function DatePickerClear({ className, children, ...props }: DatePickerClearProps) {
  return (
    <DatePickerClearPrimitive
      aria-label="Clear"
      className={cn(iconButtonClasses, "data-empty:hidden", className)}
      {...props}
    >
      {children ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </DatePickerClearPrimitive>
  );
}

type DatePickerContentProps = Omit<
  React.ComponentProps<typeof DatePickerContentPrimitive>,
  "className"
> & {
  className?: string;
};

// The popup, a dialog named "Choose date", drawn like a Popover. It opens below the group, scaling
// from it. Without children it holds the calendar; pass children to add presets beside it.
function DatePickerContent({
  className,
  sideOffset = 4,
  children,
  ...props
}: DatePickerContentProps) {
  return (
    <DatePickerContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "z-50 flex w-max gap-3 rounded-xl border bg-popover p-3 text-popover-foreground shadow-md outline-none",
        "origin-(--transform-origin) transition duration-(--duration-fast) ease-out",
        "data-starting-style:scale-95 data-starting-style:opacity-0",
        "data-ending-style:scale-95 data-ending-style:opacity-0",
        className,
      )}
      {...props}
    >
      {children ?? <DatePickerCalendar />}
    </DatePickerContentPrimitive>
  );
}

const stepClasses = cn(iconButtonClasses, "size-7");

type DatePickerCalendarProps = React.ComponentProps<"div">;

// Previous, the heading and Next above a grid for each month the picker shows. Arrow keys move
// a day or a week, Page Up and Page Down a month (with Shift, a year), Home and End to the week's
// edges.
function DatePickerCalendar({ className, ...props }: DatePickerCalendarProps) {
  const months = React.useContext(MonthsContext);
  return (
    <div
      data-slot="date-picker-calendar"
      className={cn("flex flex-col gap-3", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <CalendarPrevious className={stepClasses}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            className="rtl:-scale-x-100"
          >
            <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </CalendarPrevious>
        <CalendarHeading className="text-sm font-medium" />
        <CalendarNext className={stepClasses}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            className="rtl:-scale-x-100"
          >
            <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </CalendarNext>
      </div>
      <div className="flex gap-4">
        {Array.from({ length: months }, (_, offset) => (
          <CalendarGrid key={offset} offset={offset} className="border-separate border-spacing-y-1">
            <CalendarWeekdays>
              {(index) => (
                <CalendarWeekday
                  index={index}
                  className="size-9 p-0 text-xs font-normal text-muted-foreground"
                />
              )}
            </CalendarWeekdays>
            <CalendarWeeks>
              {(cell) => <CalendarDay value={cell.date} className={dayClasses} />}
            </CalendarWeeks>
          </CalendarGrid>
        ))}
      </div>
    </div>
  );
}

// A day is the grid cell itself, which holds the one tab stop. Selected days fill with primary; a
// range's days between its ends get the accent and join up, and so does the range previewed while
// the end is being picked.
const dayClasses = cn(
  "size-9 cursor-default rounded-md p-0 text-center text-sm text-foreground tabular-nums",
  "outline-none transition duration-(--duration-fast) ease-out",
  "hover:bg-accent hover:text-accent-foreground",
  "focus-visible:ring-3 focus-visible:ring-ring",
  "data-today:not-data-selected:bg-accent data-today:font-medium",
  "data-outside:text-muted-foreground",
  "data-preview:bg-accent data-preview:text-accent-foreground",
  "data-range-middle:rounded-none data-range-middle:bg-accent data-range-middle:text-accent-foreground",
  "data-range-start:rounded-e-none data-range-end:rounded-s-none data-range-start:data-range-end:rounded-md",
  "data-selected:not-data-range-middle:bg-primary data-selected:not-data-range-middle:text-primary-foreground",
  "data-unavailable:text-muted-foreground data-unavailable:line-through",
  "data-disabled:pointer-events-none data-disabled:opacity-50",
);

type DatePickerHintProps = Omit<
  React.ComponentProps<typeof DatePickerHintPrimitive>,
  "className"
> & {
  className?: string;
};

// The format to type, like "MM/DD/YYYY", in the picker's locale. The inputs are described by it.
function DatePickerHint({ className, ...props }: DatePickerHintProps) {
  return (
    <DatePickerHintPrimitive
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

type DatePickerPresetProps = Omit<
  React.ComponentProps<typeof DatePickerPresetPrimitive>,
  "className"
> & {
  className?: string;
};

// A ghost Button that picks the date, or range, it holds, like "Last 7 days", and closes the
// popup. The one matching the value shows pressed.
function DatePickerPreset({ className, ...props }: DatePickerPresetProps) {
  return (
    <DatePickerPresetPrimitive
      className={cn(
        buttonVariants({ variant: "ghost", size: "sm" }),
        "w-full justify-start font-normal",
        "data-selected:bg-accent data-selected:text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}

export type {
  DatePickerCalendarProps,
  DatePickerClearProps,
  DatePickerContentProps,
  DatePickerGroupProps,
  DatePickerHintProps,
  DatePickerInputProps,
  DatePickerPresetProps,
  DatePickerProps,
  DatePickerSeparatorProps,
  DatePickerTriggerProps,
};
export {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerGroup,
  DatePickerHint,
  DatePickerInput,
  DatePickerPreset,
  DatePickerSeparator,
  DatePickerTrigger,
};
