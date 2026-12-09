"use client";

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "@roop/ui";
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { type ColorScheme, setColorScheme, useColorScheme } from "@/lib/color-scheme";

const schemes = [
  { value: "system", label: "System", icon: MonitorIcon },
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
] as const;

// Light, dark or system. Before hydration nothing is checked, rather than the wrong one.
export function ThemeToggle({ className }: { className?: string }) {
  const scheme = useColorScheme();
  return (
    <SegmentedControl<ColorScheme>
      aria-label="Theme"
      size="sm"
      value={scheme}
      onValueChange={(value) => {
        if (value) setColorScheme(value);
      }}
      className={className}
    >
      <SegmentedControlIndicator />
      {schemes.map(({ value, label, icon: Icon }) => (
        <SegmentedControlItem key={value} value={value} aria-label={label}>
          <Icon aria-hidden="true" />
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}
