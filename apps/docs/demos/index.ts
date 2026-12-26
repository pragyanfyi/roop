import type { ComponentType } from "react";
import AccordionAlwaysOpen from "./accordion-always-open";
import AccordionController from "./accordion-controller";
import AccordionDemo from "./accordion-demo";
import AccordionDisabled from "./accordion-disabled";
import AccordionFind from "./accordion-find";
import AccordionMultiple from "./accordion-multiple";
import AlertAction from "./alert-action";
import AlertDemo from "./alert-demo";
import AlertDestructive from "./alert-destructive";
import AlertDialogAction from "./alert-dialog-action";
import AlertDialogConfirm from "./alert-dialog-confirm";
import AlertDialogDemo from "./alert-dialog-demo";
import AlertDialogDestructive from "./alert-dialog-destructive";
import AlertRich from "./alert-rich";
import AlertStatus from "./alert-status";
import AutocompleteAsync from "./autocomplete-async";
import AutocompleteButtons from "./autocomplete-buttons";
import AutocompleteDemo from "./autocomplete-demo";
import AutocompleteGroups from "./autocomplete-groups";
import AutocompleteInline from "./autocomplete-inline";
import AutocompleteSearch from "./autocomplete-search";
import AvatarDemo from "./avatar-demo";
import AvatarFallback from "./avatar-fallback";
import AvatarGroup from "./avatar-group";
import AvatarName from "./avatar-name";
import AvatarSizes from "./avatar-sizes";
import BadgeCount from "./badge-count";
import BadgeDemo from "./badge-demo";
import BadgeIcon from "./badge-icon";
import BadgeLink from "./badge-link";
import BadgeTruncate from "./badge-truncate";
import BadgeVariants from "./badge-variants";
import ButtonDemo from "./button-demo";
import ButtonGroupDemo from "./button-group-demo";
import ButtonGroupInput from "./button-group-input";
import ButtonGroupSplit from "./button-group-split";
import ButtonGroupVertical from "./button-group-vertical";
import ButtonIcon from "./button-icon";
import ButtonLink from "./button-link";
import ButtonPending from "./button-pending";
import ButtonSizes from "./button-sizes";
import ButtonVariants from "./button-variants";
import CalendarBounds from "./calendar-bounds";
import CalendarDays from "./calendar-days";
import CalendarDemo from "./calendar-demo";
import CalendarMultiple from "./calendar-multiple";
import CalendarRange from "./calendar-range";
import CalendarSelects from "./calendar-selects";
import CardBordered from "./card-bordered";
import CardDemo from "./card-demo";
import CardForm from "./card-form";
import CardFrame from "./card-frame";
import CardSmall from "./card-small";
import CarouselAutoplay from "./carousel-autoplay";
import CarouselDemo from "./carousel-demo";
import CarouselLoop from "./carousel-loop";
import CarouselSeveral from "./carousel-several";
import CarouselVertical from "./carousel-vertical";
import ChartArea from "./chart-area";
import ChartCard from "./chart-card";
import ChartDemo from "./chart-demo";
import ChartLine from "./chart-line";
import ChartStacked from "./chart-stacked";
import ChartTooltip from "./chart-tooltip";
import CheckboxDemo from "./checkbox-demo";
import CheckboxField from "./checkbox-field";
import CheckboxGroup from "./checkbox-group";
import CheckboxRequired from "./checkbox-required";
import CheckboxSelectAll from "./checkbox-select-all";
import CodeBlockDemo from "./code-block-demo";
import CodeBlockDiff from "./code-block-diff";
import CodeBlockError from "./code-block-error";
import CodeBlockFloating from "./code-block-floating";
import CodeBlockHighlight from "./code-block-highlight";
import CodeBlockStreaming from "./code-block-streaming";
import CodeBlockTerminal from "./code-block-terminal";
import CollapsibleControlled from "./collapsible-controlled";
import CollapsibleDemo from "./collapsible-demo";
import CollapsibleIcon from "./collapsible-icon";
import CollapsibleKeepMounted from "./collapsible-keep-mounted";
import ColorPickerAlpha from "./color-picker-alpha";
import ColorPickerDemo from "./color-picker-demo";
import ColorPickerOklch from "./color-picker-oklch";
import ColorPickerPopover from "./color-picker-popover";
import ColorPickerPresets from "./color-picker-presets";
import ComboboxCreate from "./combobox-create";
import ComboboxDemo from "./combobox-demo";
import ComboboxGroups from "./combobox-groups";
import ComboboxKeywords from "./combobox-keywords";
import ComboboxMultiple from "./combobox-multiple";
import ComboboxRequired from "./combobox-required";
import CommandData from "./command-data";
import CommandDemo from "./command-demo";
import CommandDialog from "./command-dialog";
import CommandLoading from "./command-loading";
import CommandPages from "./command-pages";
import CommandShortcuts from "./command-shortcuts";
import DateInputBounds from "./date-input-bounds";
import DateInputDemo from "./date-input-demo";
import DateInputLocale from "./date-input-locale";
import DateInputRequired from "./date-input-required";
import DateInputTime from "./date-input-time";
import DatePickerBounds from "./date-picker-bounds";
import DatePickerClear from "./date-picker-clear";
import DatePickerDemo from "./date-picker-demo";
import DatePickerLocale from "./date-picker-locale";
import DatePickerPresets from "./date-picker-presets";
import DatePickerRange from "./date-picker-range";
import DatePickerRequired from "./date-picker-required";
import DialogAction from "./dialog-action";
import DialogController from "./dialog-controller";
import DialogDemo from "./dialog-demo";
import DialogScrolling from "./dialog-scrolling";
import DialogSizes from "./dialog-sizes";
import DialogUnsaved from "./dialog-unsaved";
import DrawerActionSheet from "./drawer-action-sheet";
import DrawerDemo from "./drawer-demo";
import DrawerNonModal from "./drawer-non-modal";
import DrawerSides from "./drawer-sides";
import DrawerSnapPoints from "./drawer-snap-points";
import DrawerUnsaved from "./drawer-unsaved";
import EmptyAvatars from "./empty-avatars";
import EmptyBordered from "./empty-bordered";
import EmptyDemo from "./empty-demo";
import EmptySearch from "./empty-search";
import FieldCards from "./field-cards";
import FieldDemo from "./field-demo";
import FieldHorizontal from "./field-horizontal";
import FieldServerError from "./field-server-error";
import FieldSet from "./field-set";
import FieldValidation from "./field-validation";
import FileInputButton from "./file-input-button";
import FileInputComposer from "./file-input-composer";
import FileInputDemo from "./file-input-demo";
import FileInputGrid from "./file-input-grid";
import FileInputLimits from "./file-input-limits";
import FileInputRequired from "./file-input-required";
import HoverCardController from "./hover-card-controller";
import HoverCardDelay from "./hover-card-delay";
import HoverCardDemo from "./hover-card-demo";
import HoverCardSides from "./hover-card-sides";
import ImageCropperAspectRatio from "./image-cropper-aspect-ratio";
import ImageCropperAvatar from "./image-cropper-avatar";
import ImageCropperDemo from "./image-cropper-demo";
import ImageCropperLimits from "./image-cropper-limits";
import InputClear from "./input-clear";
import InputDemo from "./input-demo";
import InputField from "./input-field";
import InputGroup from "./input-group";
import InputInvalid from "./input-invalid";
import KbdButton from "./kbd-button";
import KbdDemo from "./kbd-demo";
import KbdPlatform from "./kbd-platform";
import KbdSequence from "./kbd-sequence";
import KbdShortcut from "./kbd-shortcut";
import LabelDemo from "./label-demo";
import LabelDisabled from "./label-disabled";
import LabelWrapping from "./label-wrapping";
import ListboxDemo from "./listbox-demo";
import ListboxDescriptions from "./listbox-descriptions";
import ListboxGroups from "./listbox-groups";
import ListboxHorizontal from "./listbox-horizontal";
import ListboxMultiple from "./listbox-multiple";
import MenuCheckboxRadio from "./menu-checkbox-radio";
import MenuContext from "./menu-context";
import MenuData from "./menu-data";
import MenuDemo from "./menu-demo";
import MenuSubmenu from "./menu-submenu";
import MenubarDemo from "./menubar-demo";
import MenubarVertical from "./menubar-vertical";
import MeterBattery from "./meter-battery";
import MeterDemo from "./meter-demo";
import MeterLabel from "./meter-label";
import MeterSizes from "./meter-sizes";
import MeterStatus from "./meter-status";
import MeterValueLabel from "./meter-value-label";
import NavigationMenuClick from "./navigation-menu-click";
import NavigationMenuDemo from "./navigation-menu-demo";
import NavigationMenuIcons from "./navigation-menu-icons";
import NavigationMenuVertical from "./navigation-menu-vertical";
import NumberInputBounds from "./number-input-bounds";
import NumberInputDemo from "./number-input-demo";
import NumberInputEnd from "./number-input-end";
import NumberInputFormat from "./number-input-format";
import NumberInputRequired from "./number-input-required";
import NumberInputStep from "./number-input-step";
import OtpInputComplete from "./otp-input-complete";
import OtpInputDemo from "./otp-input-demo";
import OtpInputLength from "./otp-input-length";
import OtpInputLetters from "./otp-input-letters";
import PaginationDemo from "./pagination-demo";
import PaginationIcons from "./pagination-icons";
import PaginationResults from "./pagination-results";
import PaginationSiblings from "./pagination-siblings";
import PasswordInputDemo from "./password-input-demo";
import PasswordInputInvalid from "./password-input-invalid";
import PasswordInputNew from "./password-input-new";
import PasswordInputVisible from "./password-input-visible";
import PopoverController from "./popover-controller";
import PopoverDemo from "./popover-demo";
import PopoverForm from "./popover-form";
import PopoverHover from "./popover-hover";
import PopoverSheet from "./popover-sheet";
import PopoverSides from "./popover-sides";
import PreferencesCancel from "./preferences-cancel";
import PreferencesColorScheme from "./preferences-color-scheme";
import PreferencesDemo from "./preferences-demo";
import ProgressDemo from "./progress-demo";
import ProgressIndeterminate from "./progress-indeterminate";
import ProgressLabel from "./progress-label";
import ProgressSizes from "./progress-sizes";
import ProgressUpload from "./progress-upload";
import RadioGroupCards from "./radio-group-cards";
import RadioGroupDemo from "./radio-group-demo";
import RadioGroupDescriptions from "./radio-group-descriptions";
import RadioGroupRequired from "./radio-group-required";
import RadioGroupRow from "./radio-group-row";
import RatingAverage from "./rating-average";
import RatingDemo from "./rating-demo";
import RatingHalf from "./rating-half";
import RatingIcon from "./rating-icon";
import RatingRequired from "./rating-required";
import ResizableCollapsible from "./resizable-collapsible";
import ResizableDemo from "./resizable-demo";
import ResizableNested from "./resizable-nested";
import ResizableSaved from "./resizable-saved";
import ResizableVertical from "./resizable-vertical";
import ScrollAreaDemo from "./scroll-area-demo";
import ScrollAreaFade from "./scroll-area-fade";
import ScrollAreaHorizontal from "./scroll-area-horizontal";
import ScrollAreaLog from "./scroll-area-log";
import SegmentedControlDemo from "./segmented-control-demo";
import SegmentedControlField from "./segmented-control-field";
import SegmentedControlIcons from "./segmented-control-icons";
import SegmentedControlSizes from "./segmented-control-sizes";
import SegmentedControlVertical from "./segmented-control-vertical";
import SelectDemo from "./select-demo";
import SelectGroups from "./select-groups";
import SelectItems from "./select-items";
import SelectMultiple from "./select-multiple";
import SelectRequired from "./select-required";
import SelectSearch from "./select-search";
import SeparatorDecorative from "./separator-decorative";
import SeparatorDemo from "./separator-demo";
import SkeletonDemo from "./skeleton-demo";
import SkeletonLoading from "./skeleton-loading";
import SkeletonShapes from "./skeleton-shapes";
import SliderDemo from "./slider-demo";
import SliderRange from "./slider-range";
import SliderStep from "./slider-step";
import SliderValue from "./slider-value";
import SliderVertical from "./slider-vertical";
import SpinnerButton from "./spinner-button";
import SpinnerDemo from "./spinner-demo";
import SpinnerInput from "./spinner-input";
import SpinnerSizes from "./spinner-sizes";
import SpinnerText from "./spinner-text";
import StepperDemo from "./stepper-demo";
import StepperNonLinear from "./stepper-non-linear";
import StepperValidation from "./stepper-validation";
import StepperVertical from "./stepper-vertical";
import SwitchDemo from "./switch-demo";
import SwitchDisabled from "./switch-disabled";
import SwitchField from "./switch-field";
import SwitchForm from "./switch-form";
import SwitchSizes from "./switch-sizes";
import TableActions from "./table-actions";
import TableDemo from "./table-demo";
import TableEmpty from "./table-empty";
import TableNumbers from "./table-numbers";
import TableScroll from "./table-scroll";
import TableSelection from "./table-selection";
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
import TimeInputBounds from "./time-input-bounds";
import TimeInputClock from "./time-input-clock";
import TimeInputDemo from "./time-input-demo";
import TimeInputRequired from "./time-input-required";
import TimeInputSeconds from "./time-input-seconds";
import TimelineDemo from "./timeline-demo";
import TimelineGroups from "./timeline-groups";
import TimelineHorizontal from "./timeline-horizontal";
import TimelineMarkers from "./timeline-markers";
import TimelineStatus from "./timeline-status";
import ToastAction from "./toast-action";
import ToastCustom from "./toast-custom";
import ToastDemo from "./toast-demo";
import ToastPosition from "./toast-position";
import ToastPromise from "./toast-promise";
import ToastTypes from "./toast-types";
import ToastUpdate from "./toast-update";
import ToggleDemo from "./toggle-demo";
import ToggleGroup from "./toggle-group";
import ToggleGroupSingle from "./toggle-group-single";
import ToggleSizes from "./toggle-sizes";
import ToggleVariants from "./toggle-variants";
import TokenInputDeletion from "./token-input-deletion";
import TokenInputDemo from "./token-input-demo";
import TokenInputForm from "./token-input-form";
import TokenInputPrompt from "./token-input-prompt";
import TokenInputRender from "./token-input-render";
import ToolbarDemo from "./toolbar-demo";
import ToolbarDisabled from "./toolbar-disabled";
import ToolbarInput from "./toolbar-input";
import ToolbarMenus from "./toolbar-menus";
import ToolbarVertical from "./toolbar-vertical";
import TooltipDemo from "./tooltip-demo";
import TooltipDisabled from "./tooltip-disabled";
import TooltipIcons from "./tooltip-icons";
import TooltipSides from "./tooltip-sides";
import TooltipToggleable from "./tooltip-toggleable";
import TreeCheckable from "./tree-checkable";
import TreeDemo from "./tree-demo";
import TreeIcons from "./tree-icons";
import TreeLazy from "./tree-lazy";
import TreeLinks from "./tree-links";
import TriggerMenuArguments from "./trigger-menu-arguments";
import TriggerMenuDemo from "./trigger-menu-demo";
import TriggerMenuIcons from "./trigger-menu-icons";
import TriggerMenuLoading from "./trigger-menu-loading";
import TriggerMenuTriggers from "./trigger-menu-triggers";
import UseCopyToClipboardDemo from "./use-copy-to-clipboard-demo";
import UseMediaQueryDemo from "./use-media-query-demo";
import WaterfallColumns from "./waterfall-columns";
import WaterfallDemo from "./waterfall-demo";
import WaterfallSticky from "./waterfall-sticky";
import WaterfallZoom from "./waterfall-zoom";

// Every demo a `<ComponentPreview name="…" />` can show, keyed by its file name in this folder.
export const demos: Record<string, ComponentType> = {
  "accordion-always-open": AccordionAlwaysOpen,
  "accordion-controller": AccordionController,
  "accordion-demo": AccordionDemo,
  "accordion-disabled": AccordionDisabled,
  "accordion-find": AccordionFind,
  "accordion-multiple": AccordionMultiple,
  "alert-action": AlertAction,
  "alert-demo": AlertDemo,
  "alert-destructive": AlertDestructive,
  "alert-dialog-action": AlertDialogAction,
  "alert-dialog-confirm": AlertDialogConfirm,
  "alert-dialog-demo": AlertDialogDemo,
  "alert-dialog-destructive": AlertDialogDestructive,
  "alert-rich": AlertRich,
  "alert-status": AlertStatus,
  "autocomplete-async": AutocompleteAsync,
  "autocomplete-buttons": AutocompleteButtons,
  "autocomplete-demo": AutocompleteDemo,
  "autocomplete-groups": AutocompleteGroups,
  "autocomplete-inline": AutocompleteInline,
  "autocomplete-search": AutocompleteSearch,
  "avatar-demo": AvatarDemo,
  "avatar-fallback": AvatarFallback,
  "avatar-group": AvatarGroup,
  "avatar-name": AvatarName,
  "avatar-sizes": AvatarSizes,
  "badge-count": BadgeCount,
  "badge-demo": BadgeDemo,
  "badge-icon": BadgeIcon,
  "badge-link": BadgeLink,
  "badge-truncate": BadgeTruncate,
  "badge-variants": BadgeVariants,
  "button-demo": ButtonDemo,
  "button-group-demo": ButtonGroupDemo,
  "button-group-input": ButtonGroupInput,
  "button-group-split": ButtonGroupSplit,
  "button-group-vertical": ButtonGroupVertical,
  "button-icon": ButtonIcon,
  "button-link": ButtonLink,
  "button-pending": ButtonPending,
  "button-sizes": ButtonSizes,
  "button-variants": ButtonVariants,
  "calendar-bounds": CalendarBounds,
  "calendar-days": CalendarDays,
  "calendar-demo": CalendarDemo,
  "calendar-multiple": CalendarMultiple,
  "calendar-range": CalendarRange,
  "calendar-selects": CalendarSelects,
  "card-bordered": CardBordered,
  "card-demo": CardDemo,
  "card-form": CardForm,
  "card-frame": CardFrame,
  "card-small": CardSmall,
  "carousel-autoplay": CarouselAutoplay,
  "carousel-demo": CarouselDemo,
  "carousel-loop": CarouselLoop,
  "carousel-several": CarouselSeveral,
  "carousel-vertical": CarouselVertical,
  "chart-area": ChartArea,
  "chart-card": ChartCard,
  "chart-demo": ChartDemo,
  "chart-line": ChartLine,
  "chart-stacked": ChartStacked,
  "chart-tooltip": ChartTooltip,
  "checkbox-demo": CheckboxDemo,
  "checkbox-field": CheckboxField,
  "checkbox-group": CheckboxGroup,
  "checkbox-required": CheckboxRequired,
  "checkbox-select-all": CheckboxSelectAll,
  "code-block-demo": CodeBlockDemo,
  "code-block-diff": CodeBlockDiff,
  "code-block-error": CodeBlockError,
  "code-block-floating": CodeBlockFloating,
  "code-block-highlight": CodeBlockHighlight,
  "code-block-streaming": CodeBlockStreaming,
  "code-block-terminal": CodeBlockTerminal,
  "collapsible-controlled": CollapsibleControlled,
  "collapsible-demo": CollapsibleDemo,
  "collapsible-icon": CollapsibleIcon,
  "collapsible-keep-mounted": CollapsibleKeepMounted,
  "color-picker-alpha": ColorPickerAlpha,
  "color-picker-demo": ColorPickerDemo,
  "color-picker-oklch": ColorPickerOklch,
  "color-picker-popover": ColorPickerPopover,
  "color-picker-presets": ColorPickerPresets,
  "combobox-create": ComboboxCreate,
  "combobox-demo": ComboboxDemo,
  "combobox-groups": ComboboxGroups,
  "combobox-keywords": ComboboxKeywords,
  "combobox-multiple": ComboboxMultiple,
  "combobox-required": ComboboxRequired,
  "command-data": CommandData,
  "command-demo": CommandDemo,
  "command-dialog": CommandDialog,
  "command-loading": CommandLoading,
  "command-pages": CommandPages,
  "command-shortcuts": CommandShortcuts,
  "date-input-bounds": DateInputBounds,
  "date-input-demo": DateInputDemo,
  "date-input-locale": DateInputLocale,
  "date-input-required": DateInputRequired,
  "date-input-time": DateInputTime,
  "date-picker-bounds": DatePickerBounds,
  "date-picker-clear": DatePickerClear,
  "date-picker-demo": DatePickerDemo,
  "date-picker-locale": DatePickerLocale,
  "date-picker-presets": DatePickerPresets,
  "date-picker-range": DatePickerRange,
  "date-picker-required": DatePickerRequired,
  "dialog-action": DialogAction,
  "dialog-controller": DialogController,
  "dialog-demo": DialogDemo,
  "dialog-scrolling": DialogScrolling,
  "dialog-sizes": DialogSizes,
  "dialog-unsaved": DialogUnsaved,
  "drawer-action-sheet": DrawerActionSheet,
  "drawer-demo": DrawerDemo,
  "drawer-non-modal": DrawerNonModal,
  "drawer-sides": DrawerSides,
  "drawer-snap-points": DrawerSnapPoints,
  "drawer-unsaved": DrawerUnsaved,
  "empty-avatars": EmptyAvatars,
  "empty-bordered": EmptyBordered,
  "empty-demo": EmptyDemo,
  "empty-search": EmptySearch,
  "field-cards": FieldCards,
  "field-demo": FieldDemo,
  "field-horizontal": FieldHorizontal,
  "field-server-error": FieldServerError,
  "field-set": FieldSet,
  "field-validation": FieldValidation,
  "file-input-button": FileInputButton,
  "file-input-composer": FileInputComposer,
  "file-input-demo": FileInputDemo,
  "file-input-grid": FileInputGrid,
  "file-input-limits": FileInputLimits,
  "file-input-required": FileInputRequired,
  "hover-card-controller": HoverCardController,
  "hover-card-delay": HoverCardDelay,
  "hover-card-demo": HoverCardDemo,
  "hover-card-sides": HoverCardSides,
  "image-cropper-aspect-ratio": ImageCropperAspectRatio,
  "image-cropper-avatar": ImageCropperAvatar,
  "image-cropper-demo": ImageCropperDemo,
  "image-cropper-limits": ImageCropperLimits,
  "input-clear": InputClear,
  "input-demo": InputDemo,
  "input-field": InputField,
  "input-group": InputGroup,
  "input-invalid": InputInvalid,
  "kbd-button": KbdButton,
  "kbd-demo": KbdDemo,
  "kbd-platform": KbdPlatform,
  "kbd-sequence": KbdSequence,
  "kbd-shortcut": KbdShortcut,
  "label-demo": LabelDemo,
  "label-disabled": LabelDisabled,
  "label-wrapping": LabelWrapping,
  "listbox-demo": ListboxDemo,
  "listbox-descriptions": ListboxDescriptions,
  "listbox-groups": ListboxGroups,
  "listbox-horizontal": ListboxHorizontal,
  "listbox-multiple": ListboxMultiple,
  "menu-checkbox-radio": MenuCheckboxRadio,
  "menu-context": MenuContext,
  "menu-data": MenuData,
  "menu-demo": MenuDemo,
  "menu-submenu": MenuSubmenu,
  "menubar-demo": MenubarDemo,
  "menubar-vertical": MenubarVertical,
  "meter-battery": MeterBattery,
  "meter-demo": MeterDemo,
  "meter-label": MeterLabel,
  "meter-sizes": MeterSizes,
  "meter-status": MeterStatus,
  "meter-value-label": MeterValueLabel,
  "navigation-menu-click": NavigationMenuClick,
  "navigation-menu-demo": NavigationMenuDemo,
  "navigation-menu-icons": NavigationMenuIcons,
  "navigation-menu-vertical": NavigationMenuVertical,
  "number-input-bounds": NumberInputBounds,
  "number-input-demo": NumberInputDemo,
  "number-input-end": NumberInputEnd,
  "number-input-format": NumberInputFormat,
  "number-input-required": NumberInputRequired,
  "number-input-step": NumberInputStep,
  "otp-input-complete": OtpInputComplete,
  "otp-input-demo": OtpInputDemo,
  "otp-input-length": OtpInputLength,
  "otp-input-letters": OtpInputLetters,
  "pagination-demo": PaginationDemo,
  "pagination-icons": PaginationIcons,
  "pagination-results": PaginationResults,
  "pagination-siblings": PaginationSiblings,
  "password-input-demo": PasswordInputDemo,
  "password-input-invalid": PasswordInputInvalid,
  "password-input-new": PasswordInputNew,
  "password-input-visible": PasswordInputVisible,
  "popover-controller": PopoverController,
  "popover-demo": PopoverDemo,
  "popover-form": PopoverForm,
  "popover-hover": PopoverHover,
  "popover-sheet": PopoverSheet,
  "popover-sides": PopoverSides,
  "preferences-cancel": PreferencesCancel,
  "preferences-color-scheme": PreferencesColorScheme,
  "preferences-demo": PreferencesDemo,
  "progress-demo": ProgressDemo,
  "progress-indeterminate": ProgressIndeterminate,
  "progress-label": ProgressLabel,
  "progress-sizes": ProgressSizes,
  "progress-upload": ProgressUpload,
  "radio-group-cards": RadioGroupCards,
  "radio-group-demo": RadioGroupDemo,
  "radio-group-descriptions": RadioGroupDescriptions,
  "radio-group-required": RadioGroupRequired,
  "radio-group-row": RadioGroupRow,
  "rating-average": RatingAverage,
  "rating-demo": RatingDemo,
  "rating-half": RatingHalf,
  "rating-icon": RatingIcon,
  "rating-required": RatingRequired,
  "resizable-collapsible": ResizableCollapsible,
  "resizable-demo": ResizableDemo,
  "resizable-nested": ResizableNested,
  "resizable-saved": ResizableSaved,
  "resizable-vertical": ResizableVertical,
  "scroll-area-demo": ScrollAreaDemo,
  "scroll-area-fade": ScrollAreaFade,
  "scroll-area-horizontal": ScrollAreaHorizontal,
  "scroll-area-log": ScrollAreaLog,
  "segmented-control-demo": SegmentedControlDemo,
  "segmented-control-field": SegmentedControlField,
  "segmented-control-icons": SegmentedControlIcons,
  "segmented-control-sizes": SegmentedControlSizes,
  "segmented-control-vertical": SegmentedControlVertical,
  "select-demo": SelectDemo,
  "select-groups": SelectGroups,
  "select-items": SelectItems,
  "select-multiple": SelectMultiple,
  "select-required": SelectRequired,
  "select-search": SelectSearch,
  "separator-decorative": SeparatorDecorative,
  "separator-demo": SeparatorDemo,
  "skeleton-demo": SkeletonDemo,
  "skeleton-loading": SkeletonLoading,
  "skeleton-shapes": SkeletonShapes,
  "slider-demo": SliderDemo,
  "slider-range": SliderRange,
  "slider-step": SliderStep,
  "slider-value": SliderValue,
  "slider-vertical": SliderVertical,
  "spinner-button": SpinnerButton,
  "spinner-demo": SpinnerDemo,
  "spinner-input": SpinnerInput,
  "spinner-sizes": SpinnerSizes,
  "spinner-text": SpinnerText,
  "stepper-demo": StepperDemo,
  "stepper-non-linear": StepperNonLinear,
  "stepper-validation": StepperValidation,
  "stepper-vertical": StepperVertical,
  "switch-demo": SwitchDemo,
  "switch-disabled": SwitchDisabled,
  "switch-field": SwitchField,
  "switch-form": SwitchForm,
  "switch-sizes": SwitchSizes,
  "table-actions": TableActions,
  "table-demo": TableDemo,
  "table-empty": TableEmpty,
  "table-numbers": TableNumbers,
  "table-scroll": TableScroll,
  "table-selection": TableSelection,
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
  "time-input-bounds": TimeInputBounds,
  "time-input-clock": TimeInputClock,
  "time-input-demo": TimeInputDemo,
  "time-input-required": TimeInputRequired,
  "time-input-seconds": TimeInputSeconds,
  "timeline-demo": TimelineDemo,
  "timeline-groups": TimelineGroups,
  "timeline-horizontal": TimelineHorizontal,
  "timeline-markers": TimelineMarkers,
  "timeline-status": TimelineStatus,
  "toast-action": ToastAction,
  "toast-custom": ToastCustom,
  "toast-demo": ToastDemo,
  "toast-position": ToastPosition,
  "toast-promise": ToastPromise,
  "toast-types": ToastTypes,
  "toast-update": ToastUpdate,
  "toggle-demo": ToggleDemo,
  "toggle-group": ToggleGroup,
  "toggle-group-single": ToggleGroupSingle,
  "toggle-sizes": ToggleSizes,
  "toggle-variants": ToggleVariants,
  "token-input-deletion": TokenInputDeletion,
  "token-input-demo": TokenInputDemo,
  "token-input-form": TokenInputForm,
  "token-input-prompt": TokenInputPrompt,
  "token-input-render": TokenInputRender,
  "toolbar-demo": ToolbarDemo,
  "toolbar-disabled": ToolbarDisabled,
  "toolbar-input": ToolbarInput,
  "toolbar-menus": ToolbarMenus,
  "toolbar-vertical": ToolbarVertical,
  "tooltip-demo": TooltipDemo,
  "tooltip-disabled": TooltipDisabled,
  "tooltip-icons": TooltipIcons,
  "tooltip-sides": TooltipSides,
  "tooltip-toggleable": TooltipToggleable,
  "tree-checkable": TreeCheckable,
  "tree-demo": TreeDemo,
  "tree-icons": TreeIcons,
  "tree-lazy": TreeLazy,
  "tree-links": TreeLinks,
  "trigger-menu-arguments": TriggerMenuArguments,
  "trigger-menu-demo": TriggerMenuDemo,
  "trigger-menu-icons": TriggerMenuIcons,
  "trigger-menu-loading": TriggerMenuLoading,
  "trigger-menu-triggers": TriggerMenuTriggers,
  "use-copy-to-clipboard-demo": UseCopyToClipboardDemo,
  "use-media-query-demo": UseMediaQueryDemo,
  "waterfall-columns": WaterfallColumns,
  "waterfall-demo": WaterfallDemo,
  "waterfall-sticky": WaterfallSticky,
  "waterfall-zoom": WaterfallZoom,
};
