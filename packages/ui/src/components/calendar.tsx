"use client";

import {
  CalendarDay as CalendarDayPrimitive,
  CalendarGrid as CalendarGridPrimitive,
  CalendarHeading as CalendarHeadingPrimitive,
  CalendarMonthSelect as CalendarMonthSelectPrimitive,
  CalendarNext as CalendarNextPrimitive,
  CalendarPrevious as CalendarPreviousPrimitive,
  Calendar as CalendarPrimitive,
  CalendarWeekday as CalendarWeekdayPrimitive,
  CalendarWeekdays as CalendarWeekdaysPrimitive,
  CalendarWeeks as CalendarWeeksPrimitive,
  CalendarYearSelect as CalendarYearSelectPrimitive,
} from "@ui-sdk/react/calendar";
import * as React from "react";
import { buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

// How many months the calendar shows, so CalendarMonths can draw a grid for each.
const MonthsContext = React.createContext(1);

type CalendarProps = Omit<React.ComponentProps<typeof CalendarPrimitive>, "className"> & {
  className?: string;
};

// Days to pick from, on the page itself; for a field that opens one, use DatePicker. The value is
// an ISO date like "2026-10-16", a sorted list of them with `mode="multiple"`, or a `[start, end]`
// pair with `mode="range"`. It's uncontrolled with `defaultValue`, or controlled with `value` and
// `onValueChange`, and so is the month shown, with `defaultMonth`, or `month` and `onMonthChange`.
// `min`, `max` and `unavailable` block days, `months` shows several, and `locale` and
// `weekStartsOn` set the language and the first column. A `controller`, from
// `createCalendarController()`, drives it from anywhere. Without children it renders a
// CalendarHeader and CalendarMonths.
function Calendar({ className, months = 1, children, ...props }: CalendarProps) {
  return (
    <MonthsContext.Provider value={months}>
      <CalendarPrimitive
        className={cn("flex w-fit max-w-full flex-col gap-3", className)}
        months={months}
        {...props}
      >
        {children ?? (
          <>
            <CalendarHeader />
            <CalendarMonths />
          </>
        )}
      </CalendarPrimitive>
    </MonthsContext.Provider>
  );
}

type CalendarHeaderProps = React.ComponentProps<"div">;

// The row above the months. Without children it's Previous, the heading and Next.
function CalendarHeader({ className, children, ...props }: CalendarHeaderProps) {
  return (
    <div
      data-slot="calendar-header"
      className={cn("flex items-center justify-between gap-2", className)}
      {...props}
    >
      {children ?? (
        <>
          <CalendarPrevious />
          <CalendarHeading />
          <CalendarNext />
        </>
      )}
    </div>
  );
}

type CalendarHeadingProps = Omit<
  React.ComponentProps<typeof CalendarHeadingPrimitive>,
  "className"
> & {
  className?: string;
};

// The months shown, like "October 2026" or "October – November 2026". Screen readers hear it
// change, so keep one, with `className="sr-only"`, when the header shows selects instead.
function CalendarHeading({ className, ...props }: CalendarHeadingProps) {
  return <CalendarHeadingPrimitive className={cn("text-sm font-medium", className)} {...props} />;
}

const stepClasses = cn(
  buttonVariants({ variant: "ghost", size: "icon" }),
  "size-7 rounded-md text-muted-foreground hover:text-foreground",
);

type CalendarStepProps = Omit<React.ComponentProps<typeof CalendarNextPrimitive>, "className"> & {
  className?: string;
};

// A ghost icon Button that shows the month before, or the page of months before with
// `pageBy="page"`. It dims at `min`. It's named "Previous month"; pass `aria-label` in another
// language.
function CalendarPrevious({ className, children, ...props }: CalendarStepProps) {
  return (
    <CalendarPreviousPrimitive className={cn(stepClasses, className)} {...props}>
      {children ?? (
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
      )}
    </CalendarPreviousPrimitive>
  );
}

// A ghost icon Button that shows the month after, like CalendarPrevious. It dims at `max`.
function CalendarNext({ className, children, ...props }: CalendarStepProps) {
  return (
    <CalendarNextPrimitive className={cn(stepClasses, className)} {...props}>
      {children ?? (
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
      )}
    </CalendarNextPrimitive>
  );
}

const selectClasses = cn(
  "h-7 cursor-pointer appearance-none rounded-md bg-transparent ps-1.5 pe-6 text-sm font-medium text-foreground",
  "outline-none transition duration-(--duration-fast) ease-out",
  "hover:bg-accent hover:text-accent-foreground",
  "focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "*:bg-popover *:text-popover-foreground",
);

// A native select hides its own arrow, so this draws one over its end.
function SelectChevron({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-flex items-center">
      {children}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className="pointer-events-none absolute end-1.5 size-3.5 text-muted-foreground"
      >
        <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

type CalendarMonthSelectProps = Omit<
  React.ComponentProps<typeof CalendarMonthSelectPrimitive>,
  "className"
> & {
  className?: string;
};

// A native select of the months, to jump to one. Months outside `min` and `max` are disabled. It's
// named "Month"; pass `aria-label` in another language.
function CalendarMonthSelect({ className, ...props }: CalendarMonthSelectProps) {
  return (
    <SelectChevron>
      <CalendarMonthSelectPrimitive className={cn(selectClasses, className)} {...props} />
    </SelectChevron>
  );
}

type CalendarYearSelectProps = Omit<
  React.ComponentProps<typeof CalendarYearSelectPrimitive>,
  "className"
> & {
  className?: string;
};

// A native select of the years from `min` to `max`, or 10 either side of the year shown without
// them. It's named "Year"; pass `aria-label` in another language.
function CalendarYearSelect({ className, ...props }: CalendarYearSelectProps) {
  return (
    <SelectChevron>
      <CalendarYearSelectPrimitive className={cn(selectClasses, className)} {...props} />
    </SelectChevron>
  );
}

type CalendarMonthsProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** How many grids to draw. Defaults to the Calendar's `months`. */
  months?: number;
};

// A CalendarGrid for each month the calendar shows. They stack below the `sm` breakpoint, and sit
// side by side from it, wrapping when they run out of room.
function CalendarMonths({ className, months, ...props }: CalendarMonthsProps) {
  const shown = React.useContext(MonthsContext);
  const count = Math.max(1, Math.floor(months ?? shown) || 1);
  return (
    <div
      data-slot="calendar-months"
      className={cn("flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap", className)}
      {...props}
    >
      {Array.from({ length: count }, (_, offset) => (
        <CalendarGrid key={offset} offset={offset} />
      ))}
    </div>
  );
}

type CalendarGridProps = Omit<React.ComponentProps<typeof CalendarGridPrimitive>, "className"> & {
  className?: string;
};

// One month's days, a table. `offset` picks which of the months shown, from 0. Arrow keys move a
// day or a week, Page Up and Page Down a month (with Shift, a year), Home and End to the week's
// edges, and Escape drops a range half picked.
function CalendarGrid({ className, children, ...props }: CalendarGridProps) {
  return (
    <CalendarGridPrimitive
      className={cn("border-separate border-spacing-y-1", className)}
      {...props}
    >
      {children ?? (
        <>
          <CalendarWeekdays />
          <CalendarWeeks />
        </>
      )}
    </CalendarGridPrimitive>
  );
}

type CalendarWeekdaysProps = React.ComponentProps<typeof CalendarWeekdaysPrimitive>;

// The row of weekday names. Its children can be a function of a column's index that renders its
// CalendarWeekday.
function CalendarWeekdays({ children, ...props }: CalendarWeekdaysProps) {
  return (
    <CalendarWeekdaysPrimitive {...props}>
      {children ?? ((index) => <CalendarWeekday index={index} />)}
    </CalendarWeekdaysPrimitive>
  );
}

type CalendarWeekdayProps = Omit<
  React.ComponentProps<typeof CalendarWeekdayPrimitive>,
  "className"
> & {
  className?: string;
};

// A column's weekday, written in the calendar's `weekdayFormat`. Screen readers hear its full name.
function CalendarWeekday({ className, ...props }: CalendarWeekdayProps) {
  return (
    <CalendarWeekdayPrimitive
      className={cn("size-9 p-0 text-xs font-normal text-muted-foreground", className)}
      {...props}
    />
  );
}

type CalendarWeeksProps = React.ComponentProps<typeof CalendarWeeksPrimitive>;

// The month's weeks, a row each. Its children can be a function of a cell that renders its
// CalendarDay, like `(cell) => <CalendarDay value={cell.date} />`. A week keeps its height when all
// its days are hidden, so `fixedWeeks` holds without outside days.
function CalendarWeeks({ className, children, ...props }: CalendarWeeksProps) {
  return (
    <CalendarWeeksPrimitive className={cn("[&>tr]:h-9", className)} {...props}>
      {children ?? ((cell) => <CalendarDay value={cell.date} />)}
    </CalendarWeeksPrimitive>
  );
}

type CalendarDayProps = Omit<React.ComponentProps<typeof CalendarDayPrimitive>, "className"> & {
  className?: string;
};

// A day is the grid cell itself, which holds the one tab stop. Selected days fill with primary; a
// range's days between its ends get the accent and join up, and so does the range previewed while
// the end is being picked. The focused day sits above the next one, whose fill would cover its
// ring. Days that can't be picked still take pointer events, so ui-sdk keeps focus in the calendar
// when one is pressed. Its children can be a function of its state, to add to the number.
function CalendarDay({ className, ...props }: CalendarDayProps) {
  return (
    <CalendarDayPrimitive
      className={cn(
        "relative size-9 cursor-default rounded-md p-0 text-center text-sm text-foreground tabular-nums",
        "outline-none transition duration-(--duration-fast) ease-out",
        "not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground",
        "focus-visible:z-1 focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-today:not-data-selected:bg-accent data-today:font-medium",
        "data-outside:text-muted-foreground",
        "data-preview:bg-accent data-preview:text-accent-foreground",
        "data-range-middle:rounded-none data-range-middle:bg-accent data-range-middle:text-accent-foreground",
        "data-range-start:rounded-e-none data-range-end:rounded-s-none data-range-start:data-range-end:rounded-md",
        "data-selected:not-data-range-middle:bg-primary data-selected:not-data-range-middle:text-primary-foreground",
        "data-unavailable:text-muted-foreground data-unavailable:line-through",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export {
  type CalendarAnchorChangeReason,
  type CalendarChangeOptions,
  type CalendarController,
  type CalendarDayState,
  type CalendarFocusedChangeReason,
  type CalendarGridCell,
  type CalendarGridState,
  type CalendarHeadingState,
  type CalendarMode,
  type CalendarMonthChangeReason,
  type CalendarSelectOption,
  type CalendarSelectState,
  type CalendarState,
  type CalendarStepState,
  type CalendarValue,
  type CalendarValueChangeReason,
  type CalendarWeekdayState,
  createCalendarController,
  type DateMatcher,
  type DateMatchers,
  type ISOMonth,
} from "@ui-sdk/react/calendar";
export type {
  CalendarDayProps,
  CalendarGridProps,
  CalendarHeaderProps,
  CalendarHeadingProps,
  CalendarMonthSelectProps,
  CalendarMonthsProps,
  CalendarProps,
  CalendarStepProps,
  CalendarWeekdayProps,
  CalendarWeekdaysProps,
  CalendarWeeksProps,
  CalendarYearSelectProps,
};
export {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeader,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarMonths,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  CalendarYearSelect,
};
