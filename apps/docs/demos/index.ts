import type { ComponentType } from "react";
import ButtonDemo from "./button-demo";
import ButtonIcon from "./button-icon";
import ButtonLink from "./button-link";
import ButtonPending from "./button-pending";
import ButtonSizes from "./button-sizes";
import ButtonVariants from "./button-variants";
import CheckboxDemo from "./checkbox-demo";
import CheckboxField from "./checkbox-field";
import CheckboxGroup from "./checkbox-group";
import CheckboxRequired from "./checkbox-required";
import CheckboxSelectAll from "./checkbox-select-all";
import DialogAction from "./dialog-action";
import DialogController from "./dialog-controller";
import DialogDemo from "./dialog-demo";
import DialogScrolling from "./dialog-scrolling";
import DialogSizes from "./dialog-sizes";
import DialogUnsaved from "./dialog-unsaved";
import FieldCards from "./field-cards";
import FieldDemo from "./field-demo";
import FieldHorizontal from "./field-horizontal";
import FieldServerError from "./field-server-error";
import FieldSet from "./field-set";
import FieldValidation from "./field-validation";
import InputClear from "./input-clear";
import InputDemo from "./input-demo";
import InputField from "./input-field";
import InputGroup from "./input-group";
import InputInvalid from "./input-invalid";
import LabelDemo from "./label-demo";
import LabelDisabled from "./label-disabled";
import LabelWrapping from "./label-wrapping";
import RadioGroupCards from "./radio-group-cards";
import RadioGroupDemo from "./radio-group-demo";
import RadioGroupDescriptions from "./radio-group-descriptions";
import RadioGroupRequired from "./radio-group-required";
import RadioGroupRow from "./radio-group-row";
import SelectDemo from "./select-demo";
import SelectGroups from "./select-groups";
import SelectItems from "./select-items";
import SelectMultiple from "./select-multiple";
import SelectRequired from "./select-required";
import SelectSearch from "./select-search";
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
import TextareaAutoResize from "./textarea-auto-resize";
import TextareaCount from "./textarea-count";
import TextareaDemo from "./textarea-demo";
import TextareaField from "./textarea-field";
import TextareaInvalid from "./textarea-invalid";
import TextareaShortcut from "./textarea-shortcut";

// Every demo a `<ComponentPreview name="…" />` can show, keyed by its file name in this folder.
export const demos: Record<string, ComponentType> = {
  "button-demo": ButtonDemo,
  "button-icon": ButtonIcon,
  "button-link": ButtonLink,
  "button-pending": ButtonPending,
  "button-sizes": ButtonSizes,
  "button-variants": ButtonVariants,
  "checkbox-demo": CheckboxDemo,
  "checkbox-field": CheckboxField,
  "checkbox-group": CheckboxGroup,
  "checkbox-required": CheckboxRequired,
  "checkbox-select-all": CheckboxSelectAll,
  "dialog-action": DialogAction,
  "dialog-controller": DialogController,
  "dialog-demo": DialogDemo,
  "dialog-scrolling": DialogScrolling,
  "dialog-sizes": DialogSizes,
  "dialog-unsaved": DialogUnsaved,
  "field-cards": FieldCards,
  "field-demo": FieldDemo,
  "field-horizontal": FieldHorizontal,
  "field-server-error": FieldServerError,
  "field-set": FieldSet,
  "field-validation": FieldValidation,
  "input-clear": InputClear,
  "input-demo": InputDemo,
  "input-field": InputField,
  "input-group": InputGroup,
  "input-invalid": InputInvalid,
  "label-demo": LabelDemo,
  "label-disabled": LabelDisabled,
  "label-wrapping": LabelWrapping,
  "radio-group-cards": RadioGroupCards,
  "radio-group-demo": RadioGroupDemo,
  "radio-group-descriptions": RadioGroupDescriptions,
  "radio-group-required": RadioGroupRequired,
  "radio-group-row": RadioGroupRow,
  "select-demo": SelectDemo,
  "select-groups": SelectGroups,
  "select-items": SelectItems,
  "select-multiple": SelectMultiple,
  "select-required": SelectRequired,
  "select-search": SelectSearch,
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
  "textarea-auto-resize": TextareaAutoResize,
  "textarea-count": TextareaCount,
  "textarea-demo": TextareaDemo,
  "textarea-field": TextareaField,
  "textarea-invalid": TextareaInvalid,
  "textarea-shortcut": TextareaShortcut,
};
