"use client";

import { Calendar, type CalendarValue } from "@roop/ui";
import * as React from "react";

export default function CalendarMultiple() {
  const [value, setValue] = React.useState<CalendarValue>([
    "2026-10-06",
    "2026-10-13",
    "2026-10-20",
  ]);
  const days = Array.isArray(value) ? value : [];
  return (
    <div className="flex flex-col gap-3">
      <Calendar aria-label="Class days" mode="multiple" value={value} onValueChange={setValue} />
      <p className="text-sm text-muted-foreground">
        {days.length === 1 ? "1 class" : `${days.length} classes`} this term.
      </p>
    </div>
  );
}
