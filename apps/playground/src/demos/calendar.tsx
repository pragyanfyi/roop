import {
  Button,
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeader,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarMonths,
  CalendarNext,
  CalendarPrevious,
  type CalendarValue,
  CalendarWeekdays,
  CalendarWeeks,
  CalendarYearSelect,
  createCalendarController,
} from "@roop/ui";
import { type ReactNode, useState } from "react";

// The demos pin today so they read the same every day. An app leaves `today` out.
const today = "2026-10-16";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

// The calendar draws no box of its own, so it fits in a card or a popover as it is.
function Frame({ children }: { children: ReactNode }) {
  return <div className="w-fit max-w-full rounded-xl border p-3">{children}</div>;
}

function text(value: CalendarValue) {
  if (Array.isArray(value)) return value.join(", ") || "none";
  return value ?? "none";
}

function Multiple() {
  const [value, setValue] = useState<CalendarValue>(["2026-10-06", "2026-10-13", "2026-10-20"]);
  return (
    <>
      <Frame>
        <Calendar
          aria-label="Class days"
          mode="multiple"
          today={today}
          value={value}
          onValueChange={setValue}
        />
      </Frame>
      <Note>Selected: {text(value)}</Note>
    </>
  );
}

// Buttons outside the calendar move it through this controller.
const controller = createCalendarController();

function Controlled() {
  const [value, setValue] = useState<CalendarValue>("2026-10-16");
  const [month, setMonth] = useState("2026-10");
  const [log, setLog] = useState("Pick a day or turn the month.");
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => controller.setValue("2026-10-31")}>
          Pick October 31
        </Button>
        <Button variant="outline" size="sm" onClick={() => controller.setMonth("2026-12")}>
          Show December
        </Button>
        <Button variant="outline" size="sm" onClick={() => controller.focus("2026-10-01")}>
          Focus October 1
        </Button>
        <Button variant="outline" size="sm" onClick={() => controller.setValue(null)}>
          Clear
        </Button>
      </div>
      <Frame>
        <Calendar
          aria-label="Controlled"
          today={today}
          controller={controller}
          deselectable
          value={value}
          onValueChange={(next, details) => {
            setValue(next);
            setLog(`value: ${text(next)} (${details.reason})`);
          }}
          month={month}
          onMonthChange={(next, details) => {
            setMonth(next);
            setLog(`month: ${next} (${details.reason})`);
          }}
        />
      </Frame>
      <Note>{log}</Note>
    </>
  );
}

// A made-up price for each night: more on Fridays and Saturdays.
function price(date: string) {
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  return weekday === 5 || weekday === 6 ? 140 : 90;
}

export function CalendarDemo() {
  return (
    <section className="flex flex-col gap-10">
      <Section title="default">
        <Note>
          One date. Arrow keys move a day or a week, Page Up and Page Down a month (with Shift, a
          year), Home and End to the week's edges, and Enter or Space picks.
        </Note>
        <Frame>
          <Calendar aria-label="Date" today={today} defaultValue="2026-10-21" />
        </Frame>
      </Section>

      <Section title="range, two months">
        <Note>
          Press a start, then an end; the days between preview as you go, and Escape drops the
          start. Below the sm breakpoint the months stack.
        </Note>
        <Frame>
          <Calendar
            aria-label="Trip"
            mode="range"
            months={2}
            today={today}
            defaultMonth="2026-10"
            defaultValue={["2026-10-27", "2026-11-05"]}
          />
        </Frame>
      </Section>

      <Section title="multiple">
        <Note>Any number of dates. A second press takes one out.</Note>
        <Multiple />
      </Section>

      <Section title="min, max and unavailable days">
        <Note>
          From October 5 to November 20, on weekdays, except October 20 to 22. Unavailable days are
          struck through, and keys still reach them so screen readers can say so.
        </Note>
        <Frame>
          <Calendar
            aria-label="Delivery"
            today={today}
            min="2026-10-05"
            max="2026-11-20"
            unavailable={[{ weekday: [0, 6] }, { from: "2026-10-20", to: "2026-10-22" }]}
          />
        </Frame>
      </Section>

      <Section title="range limits">
        <Note>Between 3 and 7 days, and never over the booked October 14.</Note>
        <Frame>
          <Calendar
            aria-label="Stay"
            mode="range"
            today={today}
            minDays={3}
            maxDays={7}
            unavailable="2026-10-14"
            defaultValue={["2026-10-19", "2026-10-22"]}
          />
        </Frame>
      </Section>

      <Section title="month and year selects">
        <Note>
          Native selects jump to a month or a year. A heading stays for screen readers, which hear
          it change.
        </Note>
        <Frame>
          <Calendar
            aria-label="Birthday"
            today={today}
            min="1930-01-01"
            max={today}
            defaultValue="1990-05-24"
          >
            <CalendarHeader>
              <CalendarPrevious />
              <CalendarHeading className="sr-only" />
              <div className="flex">
                <CalendarMonthSelect />
                <CalendarYearSelect />
              </div>
              <CalendarNext />
            </CalendarHeader>
            <CalendarMonths />
          </Calendar>
        </Frame>
      </Section>

      <Section title="controlled, with a controller">
        <Note>
          The value and the month are both controlled. Pressing the selected day again clears it,
          and the buttons go through a controller.
        </Note>
        <Controlled />
      </Section>

      <Section title="your own days">
        <Note>A function of each cell renders its day, here with a price under it.</Note>
        <Frame>
          <Calendar aria-label="Night" today={today} showOutsideDays={false}>
            <CalendarHeader />
            <CalendarGrid>
              <CalendarWeekdays />
              <CalendarWeeks>
                {(cell) => (
                  <CalendarDay value={cell.date} className="h-12 w-11">
                    {(day) => (
                      <>
                        <span className="block leading-tight">{day.label}</span>
                        <span className="block text-xs leading-tight opacity-70">
                          ${price(day.date)}
                        </span>
                      </>
                    )}
                  </CalendarDay>
                )}
              </CalendarWeeks>
            </CalendarGrid>
          </Calendar>
        </Frame>
      </Section>

      <Section title="locale, week start and name formats">
        <Note>
          German, whose week starts on Monday, and English with the week starting on Saturday, two
          letters for weekdays and short month names.
        </Note>
        <div className="flex flex-wrap items-start gap-4">
          <Frame>
            <Calendar aria-label="Termin" locale="de-DE" today={today} defaultValue="2026-10-21">
              <CalendarHeader>
                <CalendarPrevious aria-label="Voriger Monat" />
                <CalendarHeading />
                <CalendarNext aria-label="Nächster Monat" />
              </CalendarHeader>
              <CalendarMonths />
            </Calendar>
          </Frame>
          <Frame>
            <Calendar
              aria-label="Formats"
              locale="en-US"
              weekStartsOn={6}
              weekdayFormat="two-letter"
              monthFormat="short"
              today={today}
              defaultValue="2026-10-21"
            />
          </Frame>
        </div>
      </Section>

      <Section title="fixed weeks, paged by two months">
        <Note>
          Every month keeps six weeks, so turning it never changes the height. Previous and Next
          turn both months at once, and the days of the months around are hidden.
        </Note>
        <Frame>
          <Calendar
            aria-label="Quarter"
            months={2}
            pageBy="page"
            fixedWeeks
            showOutsideDays={false}
            today={today}
          />
        </Frame>
      </Section>

      <Section title="disabled and read-only">
        <Note>
          Disabled, nothing can be picked or turned. Read-only, keys and Previous and Next still
          move around, but nothing can be picked.
        </Note>
        <div className="flex flex-wrap items-start gap-4">
          <Frame>
            <Calendar aria-label="Disabled" disabled today={today} defaultValue="2026-10-21" />
          </Frame>
          <Frame>
            <Calendar aria-label="Read-only" readOnly today={today} defaultValue="2026-10-21" />
          </Frame>
        </div>
      </Section>

      <Section title="right to left">
        <div dir="rtl">
          <Frame>
            <Calendar
              aria-label="الرحلة"
              locale="ar-EG"
              weekdayFormat="narrow"
              mode="range"
              months={2}
              today={today}
              defaultValue={["2026-10-12", "2026-10-22"]}
            >
              <CalendarHeader>
                <CalendarPrevious aria-label="الشهر السابق" />
                <CalendarHeading />
                <CalendarNext aria-label="الشهر التالي" />
              </CalendarHeader>
              <CalendarMonths />
            </Calendar>
          </Frame>
        </div>
      </Section>
    </section>
  );
}
