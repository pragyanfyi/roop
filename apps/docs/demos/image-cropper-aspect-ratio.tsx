"use client";

import {
  ImageCropper,
  ImageCropperHandles,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperViewport,
  SegmentedControl,
  SegmentedControlItem,
} from "@roop/ui";
import * as React from "react";

const ratios: Record<string, number | undefined> = {
  Free: undefined,
  "1:1": 1,
  "4:3": 4 / 3,
  "16:9": 16 / 9,
};

export default function ImageCropperAspectRatio() {
  const [ratio, setRatio] = React.useState("16:9");
  return (
    <ImageCropper
      aria-label="Banner"
      src="/images/landscape.svg"
      aspectRatio={ratios[ratio]}
      className="max-w-md"
    >
      <ImageCropperViewport className="h-56">
        <ImageCropperImage alt="Hills under a low sun" />
        <ImageCropperSelection />
        <ImageCropperHandles positions={["nw", "ne", "se", "sw"]} />
      </ImageCropperViewport>
      <SegmentedControl
        aria-label="Aspect ratio"
        value={ratio}
        onValueChange={(next) => next && setRatio(next)}
      >
        {Object.keys(ratios).map((name) => (
          <SegmentedControlItem key={name} value={name}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </ImageCropper>
  );
}
