import type { ComponentType } from "react";
import ButtonDemo from "./button-demo";
import ButtonPending from "./button-pending";
import ButtonVariants from "./button-variants";
import DialogDemo from "./dialog-demo";
import DialogSizes from "./dialog-sizes";
import InputClear from "./input-clear";
import InputDemo from "./input-demo";
import InputGroup from "./input-group";
import SwitchDemo from "./switch-demo";
import SwitchField from "./switch-field";
import SwitchSizes from "./switch-sizes";
import TabsDemo from "./tabs-demo";
import TabsLine from "./tabs-line";
import TabsVertical from "./tabs-vertical";

// Every demo a `<ComponentPreview name="…" />` can show, keyed by its file name in this folder.
export const demos: Record<string, ComponentType> = {
  "button-demo": ButtonDemo,
  "button-pending": ButtonPending,
  "button-variants": ButtonVariants,
  "dialog-demo": DialogDemo,
  "dialog-sizes": DialogSizes,
  "input-clear": InputClear,
  "input-demo": InputDemo,
  "input-group": InputGroup,
  "switch-demo": SwitchDemo,
  "switch-field": SwitchField,
  "switch-sizes": SwitchSizes,
  "tabs-demo": TabsDemo,
  "tabs-line": TabsLine,
  "tabs-vertical": TabsVertical,
};
