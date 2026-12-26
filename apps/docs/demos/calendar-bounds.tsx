import { Calendar } from "@roop/ui";

export default function CalendarBounds() {
  return (
    <Calendar
      aria-label="Delivery date"
      min="2026-10-05"
      max="2026-11-20"
      defaultMonth="2026-10"
      unavailable={[{ weekday: [0, 6] }, { from: "2026-10-20", to: "2026-10-22" }]}
    />
  );
}
