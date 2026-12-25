"use client";

import { Rating } from "@roop/ui";

export default function RatingAverage() {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Rating
        readOnly
        size="sm"
        value={4.2}
        getValueLabel={(value, max) => `Rated ${value} out of ${max}`}
      />
      <span>128 reviews</span>
    </div>
  );
}
