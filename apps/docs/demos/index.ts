import type { ComponentType } from "react";
import ButtonDemo from "./button-demo";

// Every demo a `<ComponentPreview name="…" />` can show, keyed by its file name in this folder.
export const demos: Record<string, ComponentType> = {
  "button-demo": ButtonDemo,
};
