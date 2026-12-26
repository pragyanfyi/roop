import type { ComponentType } from "react";
import registry from "../../../packages/ui/registry.json";
import { AccordionDemo } from "./demos/accordion";
import { AlertDemo } from "./demos/alert";
import { AlertDialogDemo } from "./demos/alert-dialog";
import { AutocompleteDemo } from "./demos/autocomplete";
import { AvatarDemo } from "./demos/avatar";
import { BadgeDemo } from "./demos/badge";
import { ButtonDemo } from "./demos/button";
import { ButtonGroupDemo } from "./demos/button-group";
import { CalendarDemo } from "./demos/calendar";
import { CardDemo } from "./demos/card";
import { CarouselDemo } from "./demos/carousel";
import { ChartDemo } from "./demos/chart";
import { CheckboxDemo } from "./demos/checkbox";
import { ChoiceCardDemo } from "./demos/choice-card";
import { CodeBlockDemo } from "./demos/code-block";
import { CollapsibleDemo } from "./demos/collapsible";
import { ColorPickerDemo } from "./demos/color-picker";
import { ComboboxDemo } from "./demos/combobox";
import { CommandDemo } from "./demos/command";
import { DateInputDemo } from "./demos/date-input";
import { DatePickerDemo } from "./demos/date-picker";
import { DialogDemo } from "./demos/dialog";
import { DrawerDemo } from "./demos/drawer";
import { EmptyDemo } from "./demos/empty";
import { FieldDemo } from "./demos/field";
import { FileInputDemo } from "./demos/file-input";
import { HoverCardDemo } from "./demos/hover-card";
import { ImageCropperDemo } from "./demos/image-cropper";
import { InputDemo } from "./demos/input";
import { KbdDemo } from "./demos/kbd";
import { LabelDemo } from "./demos/label";
import { ListboxDemo } from "./demos/listbox";
import { MenuDemo } from "./demos/menu";
import { MenubarDemo } from "./demos/menubar";
import { MeterDemo } from "./demos/meter";
import { NavigationMenuDemo } from "./demos/navigation-menu";
import { NumberInputDemo } from "./demos/number-input";
import { OtpInputDemo } from "./demos/otp-input";
import { PaginationDemo } from "./demos/pagination";
import { PasswordInputDemo } from "./demos/password-input";
import { PopoverDemo } from "./demos/popover";
import { PreferencesDemo } from "./demos/preferences";
import { ProgressDemo } from "./demos/progress";
import { RadioGroupDemo } from "./demos/radio-group";
import { RatingDemo } from "./demos/rating";
import { ResizableDemo } from "./demos/resizable";
import { ScrollAreaDemo } from "./demos/scroll-area";
import { SegmentedControlDemo } from "./demos/segmented-control";
import { SelectDemo } from "./demos/select";
import { SeparatorDemo } from "./demos/separator";
import { SkeletonDemo } from "./demos/skeleton";
import { SliderDemo } from "./demos/slider";
import { SpinnerDemo } from "./demos/spinner";
import { StepperDemo } from "./demos/stepper";
import { SwitchDemo } from "./demos/switch";
import { TableDemo } from "./demos/table";
import { TabsDemo } from "./demos/tabs";
import { TextareaDemo } from "./demos/textarea";
import { TimeInputDemo } from "./demos/time-input";
import { TimelineDemo } from "./demos/timeline";
import { ToastDemo } from "./demos/toast";
import { ToggleDemo } from "./demos/toggle";
import { TokenInputDemo } from "./demos/token-input";
import { ToolbarDemo } from "./demos/toolbar";
import { TooltipDemo } from "./demos/tooltip";
import { TreeDemo } from "./demos/tree";
import { TriggerMenuDemo } from "./demos/trigger-menu";
import { WaterfallDemo } from "./demos/waterfall";
import { type Preview, previews } from "./previews";

// Every playground page, by group. The home page shows the groups in this order, and a page's
// previous and next links follow it. A slug is the component's registry item name, and is the
// page's URL: `#/<slug>`. A page's title and description come from its registry item, so the
// home page's cards say what the registry says. Choice Card is a pattern built from Field and
// Radio Group, with no item of its own, so it gives its own.
export type Page = {
  slug: keyof typeof previews;
  title: string;
  description: string;
  Demo: ComponentType;
  preview: Preview;
};

type Entry = Pick<Page, "slug" | "Demo"> & Partial<Pick<Page, "title" | "description">>;

function page({ slug, Demo, ...rest }: Entry): Page {
  const item = registry.items.find((candidate) => candidate.name === slug);
  const title = rest.title ?? item?.title;
  const description = rest.description ?? item?.description;
  if (!title || !description) throw new Error(`No registry item for playground page ${slug}`);
  return { slug, title, description, Demo, preview: previews[slug] };
}

export type Group = {
  title: string;
  pages: Page[];
};

const entries: { title: string; pages: Entry[] }[] = [
  {
    title: "Actions",
    pages: [
      { slug: "button", Demo: ButtonDemo },
      { slug: "button-group", Demo: ButtonGroupDemo },
      { slug: "toggle", Demo: ToggleDemo },
      { slug: "toolbar", Demo: ToolbarDemo },
    ],
  },
  {
    title: "Inputs",
    pages: [
      { slug: "input", Demo: InputDemo },
      { slug: "autocomplete", Demo: AutocompleteDemo },
      { slug: "date-input", Demo: DateInputDemo },
      { slug: "date-picker", Demo: DatePickerDemo },
      { slug: "file-input", Demo: FileInputDemo },
      { slug: "image-cropper", Demo: ImageCropperDemo },
      { slug: "number-input", Demo: NumberInputDemo },
      { slug: "otp-input", Demo: OtpInputDemo },
      { slug: "password-input", Demo: PasswordInputDemo },
      { slug: "textarea", Demo: TextareaDemo },
      { slug: "time-input", Demo: TimeInputDemo },
      { slug: "token-input", Demo: TokenInputDemo },
      { slug: "trigger-menu", Demo: TriggerMenuDemo },
    ],
  },
  {
    title: "Selection",
    pages: [
      { slug: "calendar", Demo: CalendarDemo },
      { slug: "checkbox", Demo: CheckboxDemo },
      {
        slug: "choice-card",
        title: "Choice Card",
        description: "Radios or checkboxes laid out as selectable cards, built from Field.",
        Demo: ChoiceCardDemo,
      },
      { slug: "color-picker", Demo: ColorPickerDemo },
      { slug: "combobox", Demo: ComboboxDemo },
      { slug: "listbox", Demo: ListboxDemo },
      { slug: "radio-group", Demo: RadioGroupDemo },
      { slug: "rating", Demo: RatingDemo },
      { slug: "segmented-control", Demo: SegmentedControlDemo },
      { slug: "select", Demo: SelectDemo },
      { slug: "slider", Demo: SliderDemo },
      { slug: "switch", Demo: SwitchDemo },
    ],
  },
  {
    title: "Overlays",
    pages: [
      { slug: "alert-dialog", Demo: AlertDialogDemo },
      { slug: "command", Demo: CommandDemo },
      { slug: "dialog", Demo: DialogDemo },
      { slug: "drawer", Demo: DrawerDemo },
      { slug: "hover-card", Demo: HoverCardDemo },
      { slug: "menu", Demo: MenuDemo },
      { slug: "menubar", Demo: MenubarDemo },
      { slug: "popover", Demo: PopoverDemo },
      { slug: "toast", Demo: ToastDemo },
      { slug: "tooltip", Demo: TooltipDemo },
    ],
  },
  {
    title: "Forms",
    pages: [
      { slug: "field", Demo: FieldDemo },
      { slug: "label", Demo: LabelDemo },
      { slug: "preferences", Demo: PreferencesDemo },
    ],
  },
  {
    title: "Layout",
    pages: [
      { slug: "card", Demo: CardDemo },
      { slug: "empty", Demo: EmptyDemo },
      { slug: "collapsible", Demo: CollapsibleDemo },
      { slug: "separator", Demo: SeparatorDemo },
      { slug: "kbd", Demo: KbdDemo },
      { slug: "accordion", Demo: AccordionDemo },
      { slug: "scroll-area", Demo: ScrollAreaDemo },
      { slug: "resizable", Demo: ResizableDemo },
    ],
  },
  {
    title: "Navigation",
    pages: [
      { slug: "tabs", Demo: TabsDemo },
      { slug: "pagination", Demo: PaginationDemo },
      { slug: "navigation-menu", Demo: NavigationMenuDemo },
      { slug: "stepper", Demo: StepperDemo },
      { slug: "tree", Demo: TreeDemo },
    ],
  },
  {
    title: "Display",
    pages: [
      { slug: "avatar", Demo: AvatarDemo },
      { slug: "badge", Demo: BadgeDemo },
      { slug: "carousel", Demo: CarouselDemo },
      { slug: "chart", Demo: ChartDemo },
      { slug: "code-block", Demo: CodeBlockDemo },
      { slug: "table", Demo: TableDemo },
      { slug: "timeline", Demo: TimelineDemo },
      { slug: "waterfall", Demo: WaterfallDemo },
    ],
  },
  {
    title: "Feedback",
    pages: [
      { slug: "alert", Demo: AlertDemo },
      { slug: "progress", Demo: ProgressDemo },
      { slug: "skeleton", Demo: SkeletonDemo },
      { slug: "meter", Demo: MeterDemo },
      { slug: "spinner", Demo: SpinnerDemo },
    ],
  },
];

export const groups: Group[] = entries.map((group) => ({
  title: group.title,
  pages: group.pages.map(page),
}));

export const pages = groups.flatMap((group) => group.pages);
