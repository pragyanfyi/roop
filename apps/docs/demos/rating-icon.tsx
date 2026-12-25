"use client";

import { Rating, RatingItem } from "@roop/ui";
import { HeartIcon } from "lucide-react";

export default function RatingIcon() {
  return (
    <Rating
      aria-label="How much you love it"
      size="lg"
      defaultValue={2}
      getValueLabel={(value) => (value === 1 ? "1 heart" : `${value} hearts`)}
    >
      <RatingItem>
        <HeartIcon aria-hidden="true" />
      </RatingItem>
    </Rating>
  );
}
