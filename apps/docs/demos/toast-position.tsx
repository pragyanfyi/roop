"use client";

import {
  Button,
  createToaster,
  Field,
  FieldLabel,
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
  ToastRegion,
} from "@roop/ui";
import * as React from "react";

type Side = "top" | "bottom";
type Align = "start" | "center" | "end";

// A second queue, so this region doesn't move the app's own toasts.
const toaster = createToaster<React.ReactNode>();

export default function ToastPosition() {
  const [side, setSide] = React.useState<Side>("top");
  const [align, setAlign] = React.useState<Align>("center");

  return (
    <div className="flex flex-col items-start gap-4">
      <Field>
        <FieldLabel>Side</FieldLabel>
        <SegmentedControl value={side} onValueChange={(value) => value && setSide(value as Side)}>
          <SegmentedControlIndicator />
          <SegmentedControlItem value="top">Top</SegmentedControlItem>
          <SegmentedControlItem value="bottom">Bottom</SegmentedControlItem>
        </SegmentedControl>
      </Field>
      <Field>
        <FieldLabel>Align</FieldLabel>
        <SegmentedControl
          value={align}
          onValueChange={(value) => value && setAlign(value as Align)}
        >
          <SegmentedControlIndicator />
          <SegmentedControlItem value="start">Start</SegmentedControlItem>
          <SegmentedControlItem value="center">Center</SegmentedControlItem>
          <SegmentedControlItem value="end">End</SegmentedControlItem>
        </SegmentedControl>
      </Field>
      <Button variant="outline" onClick={() => toaster(`Shown at the ${side} ${align}`)}>
        Show toast
      </Button>
      <ToastRegion
        toaster={toaster}
        side={side}
        align={align}
        closeButton
        shortcut="alt+t"
        aria-label="Placed notifications"
      />
    </div>
  );
}
