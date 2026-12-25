import type { ComponentType } from "react";
import ButtonDemo from "./button-demo";
import ButtonIcon from "./button-icon";
import ButtonLink from "./button-link";
import ButtonPending from "./button-pending";
import ButtonSizes from "./button-sizes";
import ButtonVariants from "./button-variants";
import DialogAction from "./dialog-action";
import DialogController from "./dialog-controller";
import DialogDemo from "./dialog-demo";
import DialogScrolling from "./dialog-scrolling";
import DialogSizes from "./dialog-sizes";
import DialogUnsaved from "./dialog-unsaved";
import InputClear from "./input-clear";
import InputDemo from "./input-demo";
import InputField from "./input-field";
import InputGroup from "./input-group";
import InputInvalid from "./input-invalid";
import SwitchDemo from "./switch-demo";
import SwitchDisabled from "./switch-disabled";
import SwitchField from "./switch-field";
import SwitchForm from "./switch-form";
import SwitchSizes from "./switch-sizes";
import TabsDemo from "./tabs-demo";
import TabsIcons from "./tabs-icons";
import TabsKeepMounted from "./tabs-keep-mounted";
import TabsLine from "./tabs-line";
import TabsManual from "./tabs-manual";
import TabsVertical from "./tabs-vertical";

// Every demo a `<ComponentPreview name="…" />` can show, keyed by its file name in this folder.
export const demos: Record<string, ComponentType> = {
  "button-demo": ButtonDemo,
  "button-icon": ButtonIcon,
  "button-link": ButtonLink,
  "button-pending": ButtonPending,
  "button-sizes": ButtonSizes,
  "button-variants": ButtonVariants,
  "dialog-action": DialogAction,
  "dialog-controller": DialogController,
  "dialog-demo": DialogDemo,
  "dialog-scrolling": DialogScrolling,
  "dialog-sizes": DialogSizes,
  "dialog-unsaved": DialogUnsaved,
  "input-clear": InputClear,
  "input-demo": InputDemo,
  "input-field": InputField,
  "input-group": InputGroup,
  "input-invalid": InputInvalid,
  "switch-demo": SwitchDemo,
  "switch-disabled": SwitchDisabled,
  "switch-field": SwitchField,
  "switch-form": SwitchForm,
  "switch-sizes": SwitchSizes,
  "tabs-demo": TabsDemo,
  "tabs-icons": TabsIcons,
  "tabs-keep-mounted": TabsKeepMounted,
  "tabs-line": TabsLine,
  "tabs-manual": TabsManual,
  "tabs-vertical": TabsVertical,
};
