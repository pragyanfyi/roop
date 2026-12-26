import {
  Calendar,
  CalendarHeader,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarMonths,
  CalendarNext,
  CalendarPrevious,
  CalendarYearSelect,
} from "@roop/ui";

export default function CalendarSelects() {
  return (
    <Calendar aria-label="Birthday" min="1930-01-01" max="2026-12-31" defaultValue="1990-05-24">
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
  );
}
