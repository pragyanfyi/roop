"use client";

import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeader,
  CalendarWeekdays,
  CalendarWeeks,
} from "@roop/ui";

// A night costs more on Fridays and Saturdays.
function price(date: string) {
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  return weekday === 5 || weekday === 6 ? 140 : 90;
}

export default function CalendarDays() {
  return (
    <Calendar aria-label="Check-in night" defaultMonth="2026-10" showOutsideDays={false}>
      <CalendarHeader />
      <CalendarGrid>
        <CalendarWeekdays />
        <CalendarWeeks>
          {(cell) => (
            <CalendarDay value={cell.date} className="h-12">
              {(day) => (
                <>
                  <span className="block leading-tight">{day.label}</span>
                  <span className="block text-xs leading-tight opacity-70">${price(day.date)}</span>
                </>
              )}
            </CalendarDay>
          )}
        </CalendarWeeks>
      </CalendarGrid>
    </Calendar>
  );
}
