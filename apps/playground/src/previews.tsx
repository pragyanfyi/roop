import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  Badge,
  Button,
  ButtonGroup,
  Calendar,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselViewport,
  type ChartConfig,
  ChartContainer,
  Checkbox,
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  ColorPicker,
  Combobox,
  ComboboxChips,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxTrigger,
  ComboboxValueChips,
  Command,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  cn,
  createPreference,
  createScrollAreaController,
  DateInput,
  DatePicker,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DrawerTrigger,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
  FileInput,
  FileInputDropzone,
  FileInputDropzoneIcon,
  FileInputList,
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  HoverCardTrigger,
  type ImageCrop,
  ImageCropper,
  ImageCropperGrid,
  ImageCropperHandles,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperViewport,
  Input,
  Kbd,
  KbdGroup,
  Label,
  Listbox,
  Menu,
  Menubar,
  MenubarTrigger,
  MenuTrigger,
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  OtpInput,
  OtpInputGroup,
  OtpInputSeparator,
  OtpInputSlot,
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
  PasswordInput,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Preferences,
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  RadioGroup,
  RadioGroupItem,
  Rating,
  Resizable,
  ResizableHandle,
  ResizablePanel,
  Toggle as RoopToggle,
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaFade,
  ScrollAreaScrollbar,
  ScrollAreaViewport,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectTrigger,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Textarea,
  TimeInput,
  Timeline,
  TimelineConnector,
  TimelineItem,
  TimelineMarker,
  TimelineTitle,
  ToggleGroup,
  TokenInput,
  TokenInputEditor,
  type TokenInputValue,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
  Tree,
  TriggerMenu,
  TriggerMenuInput,
  useHighlightedCode,
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallColumnHeader,
  type WaterfallData,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallRow,
  WaterfallRowHeader,
} from "@roop/ui";
import { type ComponentType, useEffect, useState } from "react";
import { BarChart, CartesianGrid, Bar as RechartsBar } from "recharts";
import { landscape } from "./sample-images";

// Each home-page card shows a preview of its component in two states. At rest it's a sketch: plain
// shapes drawn with theme tokens (`bg-muted-foreground/25`, `border`, the radius scale), so a theme
// or preset reshapes the whole grid. On hover or focus the sketch fades into the real component,
// inert, playing a short loop. `active` says whether the card is hovered or focused; a live preview
// passes it to useTick, which counts only while it's true.
export type Preview = {
  Sketch: ComponentType;
  Live: ComponentType<{ active: boolean }>;
};

// Counts up every `ms` while `active`, and goes back to 0 when it isn't. With reduced motion it
// stays at 0, so each live preview's tick-0 state is one worth looking at on its own.
function useTick(active: boolean, ms: number) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    setTick(0);
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTick((value) => value + 1), ms);
    return () => clearInterval(id);
  }, [active, ms]);
  return tick;
}

// Types `text` out a character a tick, holds it for `hold` ticks, then starts over.
function typed(text: string, tick: number, hold = 8) {
  return text.slice(0, tick % (text.length + hold));
}

// Sketch parts

function Bar({ className }: { className: string }) {
  return <div className={cn("h-2 shrink-0 rounded-full bg-muted-foreground/25", className)} />;
}

function SketchInput({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-9 w-48 items-center gap-2 rounded-md border bg-background px-3 shadow-xs">
      {children}
    </div>
  );
}

function Box({ checked }: { checked?: boolean }) {
  return checked ? (
    <div className="grid size-4 shrink-0 place-items-center rounded-xs bg-primary text-primary-foreground">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className="size-3">
        <title>Checked</title>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </div>
  ) : (
    <div className="size-4 shrink-0 rounded-xs border bg-background shadow-xs" />
  );
}

function Dot({ checked }: { checked?: boolean }) {
  return (
    <div className="grid size-4 shrink-0 place-items-center rounded-full border bg-background shadow-xs">
      {checked && <div className="size-2 rounded-full bg-primary" />}
    </div>
  );
}

function Toggle({ on }: { on?: boolean }) {
  return on ? (
    <div className="flex h-5 w-9 shrink-0 items-center justify-end rounded-full bg-primary p-0.5">
      <div className="size-4 rounded-full bg-primary-foreground" />
    </div>
  ) : (
    <div className="flex h-5 w-9 shrink-0 items-center rounded-full bg-input p-0.5">
      <div className="size-4 rounded-full bg-background" />
    </div>
  );
}

function Star({ filled }: { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={filled ? "size-5 fill-primary" : "size-5 fill-muted-foreground/25"}
    >
      <title>Star</title>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

// Live parts

function Inert({ children }: { children: React.ReactNode }) {
  return (
    <div inert aria-hidden className="flex flex-col items-center gap-3">
      {children}
    </div>
  );
}

// Previews, by registry name

const autocomplete: Preview = {
  Sketch: () => (
    <div className="flex flex-col gap-1">
      <SketchInput>
        <Bar className="w-8" />
        <div className="h-4 w-px bg-foreground" />
      </SketchInput>
      <div className="flex w-48 flex-col gap-1 rounded-lg border bg-popover p-1 shadow-xs">
        <div className="flex h-6 items-center rounded-sm bg-accent px-2">
          <Bar className="w-16" />
        </div>
        <div className="flex h-6 items-center px-2">
          <Bar className="w-12" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    // Types "man" out after the "m", with the suggestions narrowing below. The suggestions are a
    // real popup in the top layer, so they open only while the card is active, and the input sits
    // at the top of the preview so they fit inside it.
    const tick = useTick(active, 400);
    return (
      <Inert>
        <div className="flex h-40 w-56 flex-col">
          <Autocomplete
            items={["Mango", "Mandarin", "Melon", "Banana", "Kiwi"]}
            value={`m${typed("an", tick, 5)}`}
            open={active}
            readOnly
          >
            <AutocompleteInput aria-label="Fruit" />
            <AutocompleteContent />
          </Autocomplete>
        </div>
      </Inert>
    );
  },
};

const button: Preview = {
  Sketch: () => (
    <div className="flex items-center gap-2">
      <div className="flex h-9 w-24 items-center justify-center rounded-md border bg-background shadow-xs">
        <Bar className="w-10" />
      </div>
      <div className="flex h-9 w-28 items-center justify-center rounded-md bg-primary shadow-xs">
        <div className="h-2 w-12 rounded-full bg-primary-foreground/60" />
      </div>
    </div>
  ),
  Live: () => (
    <Inert>
      <div className="flex items-center gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Continue</Button>
      </div>
    </Inert>
  ),
};

const buttonGroup: Preview = {
  Sketch: () => (
    <div className="flex h-9 divide-x rounded-md border bg-background shadow-xs">
      {["w-10", "w-4", "w-4", "w-8"].map((width, index) => (
        <div key={index} className="flex items-center px-3">
          <Bar className={width} />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const page = (useTick(active, 900) % 3) + 1;
    return (
      <Inert>
        <ButtonGroup aria-label="Pages">
          <Button variant="outline">Previous</Button>
          {[1, 2, 3].map((value) => (
            <Button key={value} variant={value === page ? "secondary" : "outline"}>
              {value}
            </Button>
          ))}
          <Button variant="outline">Next</Button>
        </ButtonGroup>
      </Inert>
    );
  },
};

// Live: a formatting group that presses one more toggle each tick, then starts over from Bold.
const toggle: Preview = {
  Sketch: () => (
    <div className="flex items-center gap-1">
      {[true, false, true].map((pressed, index) => (
        <div
          key={index}
          className={cn(
            "flex size-9 items-center justify-center rounded-lg border",
            pressed ? "bg-accent" : "bg-background",
          )}
        >
          <Bar className="w-3" />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const formats = ["bold", "italic", "underline"];
    const value = formats.slice(0, useTick(active, 900) % 4 || 1);
    return (
      <Inert>
        <ToggleGroup multiple variant="outline" aria-label="Text formatting" value={value}>
          <RoopToggle value="bold">Bold</RoopToggle>
          <RoopToggle value="italic">Italic</RoopToggle>
          <RoopToggle value="underline">Underline</RoopToggle>
        </ToggleGroup>
      </Inert>
    );
  },
};

const toolbarPreviewStyles = [
  { value: "bold", label: "B", className: "font-bold" },
  { value: "italic", label: "I", className: "italic" },
  { value: "underline", label: "U", className: "underline" },
];

// Live: the styles press one after another, as Space would on each in turn.
const toolbar: Preview = {
  Sketch: () => (
    <div className="flex h-9 items-center gap-1 rounded-md border bg-background p-1 shadow-xs">
      {[true, false, false].map((pressed, index) => (
        <div
          key={index}
          className={cn(
            "flex size-7 items-center justify-center rounded-sm",
            pressed && "bg-accent",
          )}
        >
          <Bar className="w-3" />
        </div>
      ))}
      <div className="mx-0.5 h-5 w-px bg-border" />
      <div className="flex h-7 items-center px-2">
        <Bar className="w-8" />
      </div>
      <div className="flex h-7 items-center px-2">
        <Bar className="w-6" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const pressed = useTick(active, 900) % (toolbarPreviewStyles.length + 1);
    return (
      <Inert>
        <Toolbar aria-label="Formatting">
          {toolbarPreviewStyles.map((style, index) => (
            <RoopToggle key={style.value} size="sm" pressed={index < pressed}>
              <span className={style.className}>{style.label}</span>
            </RoopToggle>
          ))}
          <ToolbarSeparator />
          <ToolbarButton size="sm">Link</ToolbarButton>
          <ToolbarButton size="sm">Comment</ToolbarButton>
        </Toolbar>
      </Inert>
    );
  },
};

const datePicker: Preview = {
  Sketch: () => (
    <SketchInput>
      <Bar className="w-20" />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="ml-auto size-4 text-muted-foreground/60"
      >
        <title>Choose date</title>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M3 10h18M8 2v4M16 2v4" />
      </svg>
    </SketchInput>
  ),
  Live: ({ active }) => {
    // Steps a day at a time through a week in October, and starts over.
    const day = 14 + (useTick(active, 700) % 7);
    return (
      <Inert>
        <DatePicker locale="en-US" value={`2026-10-${day}`} className="w-56" />
      </Inert>
    );
  },
};

const previewFiles = [
  new File(["x".repeat(184_320)], "report.pdf", { type: "application/pdf" }),
  new File(["x".repeat(2_048)], "notes.txt", { type: "text/plain" }),
];

const fileInput: Preview = {
  Sketch: () => (
    <div className="flex w-52 flex-col gap-2">
      <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-muted-foreground/40 bg-background px-4 py-3">
        <div className="size-6 rounded-full border bg-background shadow-xs" />
        <Bar className="w-20" />
      </div>
      <div className="flex items-center gap-2 rounded-md border bg-background p-1.5 shadow-xs">
        <div className="size-5 shrink-0 rounded-sm bg-muted-foreground/15" />
        <Bar className="w-16" />
        <Bar className="ml-auto w-3" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    // One file lands, is swapped for the next, then the list empties and starts over.
    const step = useTick(active, 1100) % (previewFiles.length + 1);
    const file = previewFiles[step];
    const value = file ? [file] : [];
    return (
      <Inert>
        <FileInput multiple value={value} className="w-60">
          <FileInputDropzone size="sm">
            <FileInputDropzoneIcon className="size-8" />
            <p className="text-xs">Drop files or browse</p>
          </FileInputDropzone>
          <FileInputList aria-label="Files" />
        </FileInput>
      </Inert>
    );
  },
};

// Live: a real ImageCropper whose crop reframes the picture on a loop: the whole scene, the sun,
// then the hills.
const previewCrops: ImageCrop[] = [
  { x: 60, y: 60, width: 840, height: 520 },
  { x: 500, y: 60, width: 340, height: 300 },
  { x: 80, y: 280, width: 560, height: 320 },
];

const imageCropper: Preview = {
  Sketch: () => (
    <div className="relative h-28 w-44 overflow-hidden rounded-lg bg-muted-foreground/15">
      <div className="absolute inset-x-8 inset-y-5 border-2 border-primary bg-background">
        <div className="absolute inset-y-0 left-1/3 w-1/3 border-x" />
        <div className="absolute inset-x-0 top-1/3 h-1/3 border-y" />
        <div className="absolute -top-1.5 -left-1.5 size-2.5 rounded-full bg-primary" />
        <div className="absolute -top-1.5 -right-1.5 size-2.5 rounded-full bg-primary" />
        <div className="absolute -bottom-1.5 -left-1.5 size-2.5 rounded-full bg-primary" />
        <div className="absolute -right-1.5 -bottom-1.5 size-2.5 rounded-full bg-primary" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const crop = previewCrops[useTick(active, 1100) % previewCrops.length];
    return (
      <Inert>
        <ImageCropper aria-label="Photo" src={landscape} crop={crop} className="w-56">
          <ImageCropperViewport className="h-40">
            <ImageCropperImage alt="Hills under a low sun" />
            <ImageCropperSelection>
              <ImageCropperGrid alwaysVisible />
            </ImageCropperSelection>
            <ImageCropperHandles positions={["nw", "ne", "se", "sw"]} />
          </ImageCropperViewport>
        </ImageCropper>
      </Inert>
    );
  },
};

const input: Preview = {
  Sketch: () => (
    <SketchInput>
      <Bar className="w-20" />
      <div className="h-4 w-px bg-foreground" />
    </SketchInput>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 110);
    return (
      <Inert>
        <Input
          aria-label="Email"
          className="w-56"
          placeholder="you@example.com"
          value={active ? typed("ada@roop.dev", tick) : "ada@roop.dev"}
          readOnly
        />
      </Inert>
    );
  },
};

const dateInput: Preview = {
  Sketch: () => (
    <SketchInput>
      <Bar className="w-4" />
      <div className="h-3 w-px rotate-12 bg-muted-foreground/40" />
      <Bar className="w-4" />
      <div className="h-3 w-px rotate-12 bg-muted-foreground/40" />
      <Bar className="w-8" />
    </SketchInput>
  ),
  Live: ({ active }) => {
    // Steps the day through the first week of November.
    const day = (useTick(active, 700) % 7) + 2;
    return (
      <Inert>
        <DateInput
          aria-label="Date"
          locale="en-US"
          value={`2026-11-0${day}`}
          readOnly
          className="w-48"
        />
      </Inert>
    );
  },
};

const numberInput: Preview = {
  Sketch: () => (
    <div className="flex h-9 w-36 divide-x rounded-md border bg-background shadow-xs">
      <div className="grid w-9 place-items-center">
        <div className="h-0.5 w-3 rounded-full bg-muted-foreground/60" />
      </div>
      <div className="grid flex-1 place-items-center">
        <Bar className="w-5" />
      </div>
      <div className="relative grid w-9 place-items-center">
        <div className="h-0.5 w-3 rounded-full bg-muted-foreground/60" />
        <div className="absolute h-3 w-0.5 rounded-full bg-muted-foreground/60" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const value = (useTick(active, 600) % 6) + 2;
    return (
      <Inert>
        <NumberInput value={value} className="w-36">
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl aria-label="Quantity" />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
      </Inert>
    );
  },
};

const otpInput: Preview = {
  Sketch: () => (
    <div className="flex items-center gap-2">
      {[0, 1].map((group) => (
        <div key={group} className="flex items-center gap-2">
          {group === 1 && <div className="h-0.5 w-2 rounded-full bg-muted-foreground/40" />}
          <div className="flex divide-x rounded-md border bg-background shadow-xs">
            {[0, 1, 2].map((slot) => (
              <div key={slot} className="grid size-9 place-items-center">
                {group === 0 && slot < 2 && (
                  <div className="size-2 rounded-full bg-muted-foreground/40" />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 280);
    return (
      <Inert>
        <OtpInput maxLength={6} value={active ? typed("482913", tick, 5) : "48"} readOnly>
          <OtpInputGroup>
            <OtpInputSlot index={0} />
            <OtpInputSlot index={1} />
            <OtpInputSlot index={2} />
          </OtpInputGroup>
          <OtpInputSeparator />
          <OtpInputGroup>
            <OtpInputSlot index={3} />
            <OtpInputSlot index={4} />
            <OtpInputSlot index={5} />
          </OtpInputGroup>
        </OtpInput>
      </Inert>
    );
  },
};

const passwordInput: Preview = {
  Sketch: () => (
    <SketchInput>
      {[0, 1, 2, 3, 4, 5].map((dot) => (
        <div key={dot} className="size-1.5 shrink-0 rounded-full bg-muted-foreground/60" />
      ))}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="ml-auto size-4 text-muted-foreground/60"
      >
        <title>Show password</title>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    </SketchInput>
  ),
  Live: ({ active }) => {
    const visible = useTick(active, 1200) % 2 === 1;
    return (
      <Inert>
        <PasswordInput
          aria-label="Password"
          className="w-56"
          value="hunter2"
          visible={visible}
          readOnly
        />
      </Inert>
    );
  },
};

const textarea: Preview = {
  Sketch: () => (
    <div className="flex h-20 w-56 flex-col gap-2 rounded-md border bg-background p-3 shadow-xs">
      <Bar className="w-40" />
      <Bar className="w-32" />
      <Bar className="w-16" />
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 60);
    const text = "Thanks for the review! I've pushed a fix for the focus ring.";
    return (
      <Inert>
        <Textarea
          aria-label="Comment"
          className="w-56"
          value={active ? typed(text, tick, 20) : text}
          readOnly
        />
      </Inert>
    );
  },
};

// Live: the minutes tick up a few at a time, like a clock running fast.
const timeInput: Preview = {
  Sketch: () => (
    <div className="flex h-9 w-fit items-center gap-1 rounded-md border bg-background px-3 shadow-xs">
      <div className="h-5 w-6 rounded-sm bg-accent" />
      <div className="text-sm text-muted-foreground">:</div>
      <Bar className="w-5" />
      <Bar className="ml-1 w-5" />
    </div>
  ),
  Live: ({ active }) => {
    const minutes = 9 * 60 + 41 + useTick(active, 500) * 7;
    const value = `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
    return (
      <Inert>
        <TimeInput aria-label="Start time" locale="en-US" hourCycle={12} value={value} />
      </Inert>
    );
  },
};

// The top of a month: the box runs past the card's bottom edge. Live, a real Calendar, inert, whose
// range grows a day at a time over two weeks and starts over.
const calendar: Preview = {
  Sketch: () => (
    <div className="h-44 w-56 overflow-hidden px-2 pt-4">
      <div className="flex h-48 flex-col gap-3 rounded-lg border bg-background p-3">
        <div className="flex items-center justify-between">
          <Bar className="w-2" />
          <Bar className="w-16" />
          <Bar className="w-2" />
        </div>
        <div className="grid grid-cols-7 justify-items-center gap-y-3">
          {Array.from({ length: 28 }, (_, day) => (
            <div
              key={day}
              className={cn(
                "size-4 rounded-xs bg-muted-foreground/25",
                day < 4 && "invisible",
                (day === 9 || day === 12) && "bg-primary",
                (day === 10 || day === 11) && "bg-primary/25",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const end = String(8 + (useTick(active, 500) % 8)).padStart(2, "0");
    return (
      <Inert>
        <div className="h-44 w-56 overflow-hidden ps-2 pt-4">
          <div className="w-max origin-top-left scale-75 rounded-lg border bg-background p-3">
            <Calendar
              locale="en-US"
              mode="range"
              today="2026-10-01"
              value={["2026-10-06", `2026-10-${end}`]}
            />
          </div>
        </div>
      </Inert>
    );
  },
};

const checkbox: Preview = {
  Sketch: () => (
    <div className="flex flex-col gap-3">
      {(["w-24", "w-32", "w-20"] as const).map((width, index) => (
        <div key={width} className="flex items-center gap-2">
          <Box checked={index !== 1} />
          <Bar className={width} />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 700);
    const items = ["Email", "Push", "SMS"];
    return (
      <Inert>
        <div className="flex flex-col gap-3">
          {items.map((item, index) => (
            <Label key={item}>
              <Checkbox checked={(tick + index) % 3 !== 1} />
              {item}
            </Label>
          ))}
        </div>
      </Inert>
    );
  },
};

const choiceCard: Preview = {
  Sketch: () => (
    <div className="flex w-56 flex-col gap-2">
      {[true, false].map((selected) => (
        <div
          key={String(selected)}
          className={
            selected
              ? "flex items-center gap-3 rounded-md border border-primary bg-background p-3 shadow-xs"
              : "flex items-center gap-3 rounded-md border bg-background p-3 shadow-xs"
          }
        >
          <div className="flex flex-1 flex-col gap-2">
            <Bar className="w-12" />
            <Bar className="w-28" />
          </div>
          <Dot checked={selected} />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const plans = [
      { value: "hobby", title: "Hobby, free" },
      { value: "pro", title: "Pro, $20 a month" },
    ];
    const value = plans[useTick(active, 1100) % 2]?.value;
    return (
      <Inert>
        <RadioGroup aria-label="Plan" value={value} className="w-56">
          {plans.map((plan) => (
            <FieldLabel key={plan.value}>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>{plan.title}</FieldTitle>
                </FieldContent>
                <RadioGroupItem value={plan.value} />
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </Inert>
    );
  },
};

// Presets as theme tokens, so the sketch follows the theme like every other card.
const chartSwatches = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
] as const;

const colorPicker: Preview = {
  Sketch: () => (
    <div className="flex w-40 flex-col gap-2">
      <div className="relative h-20 w-full rounded-md bg-linear-to-br from-background via-primary/60 to-foreground shadow-xs ring-1 ring-foreground/10 ring-inset">
        <div className="absolute top-1/4 left-2/3 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-primary shadow-sm" />
      </div>
      <div className="flex gap-1">
        {chartSwatches.map((swatch) => (
          <div key={swatch} className={cn("h-2 flex-1 rounded-full", swatch)} />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <div className="size-5 shrink-0 rounded-sm bg-primary" />
        <Bar className="w-20" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    // Turns the hue a few degrees a tick, from a blue.
    const hue = (useTick(active, 60) * 4 + 200) % 360;
    return (
      <Inert>
        <ColorPicker
          aria-label="Brand color"
          space="hsl"
          format="hex"
          value={`hsl(${hue} 80% 50%)`}
          className="w-40"
        />
      </Inert>
    );
  },
};

const comboboxFrameworks = [
  { value: "next", label: "Next.js" },
  { value: "astro", label: "Astro" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
];

const combobox: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col gap-1.5">
      <SketchInput>
        <div className="h-4 w-12 shrink-0 rounded-sm bg-secondary" />
        <Bar className="w-10" />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="ml-auto size-4 text-muted-foreground/60"
        >
          <title>Show options</title>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </SketchInput>
      <div className="flex flex-col gap-1 rounded-lg border bg-popover p-1 shadow-sm">
        <div className="flex h-6 items-center rounded-sm bg-accent px-2">
          <Bar className="w-16" />
        </div>
        <div className="flex h-6 items-center px-2">
          <Bar className="w-20" />
        </div>
        <div className="flex h-6 items-center px-2">
          <Bar className="w-12" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    // Adds a framework chip a tick, then starts over with one.
    const count = 1 + (useTick(active, 900) % comboboxFrameworks.length);
    const value = comboboxFrameworks.slice(0, count).map((framework) => framework.value);
    return (
      <Inert>
        <Combobox multiple items={comboboxFrameworks} value={value}>
          <ComboboxInputGroup className="w-56">
            <ComboboxChips>
              <ComboboxValueChips />
              <ComboboxInput aria-label="Frameworks" placeholder="Add…" />
            </ComboboxChips>
            <ComboboxTrigger />
          </ComboboxInputGroup>
        </Combobox>
      </Inert>
    );
  },
};

// Live: a real Listbox, inert, whose selection steps down the options and starts over.
const listbox: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col gap-1 rounded-lg border bg-background p-1 shadow-xs">
      {(["w-20", "w-24", "w-14", "w-16"] as const).map((width, index) => (
        <div
          key={width}
          className={cn("flex h-7 items-center rounded-md px-2", index === 1 && "bg-accent")}
        >
          <Bar className={width} />
          {index === 1 && (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="ms-auto size-4 text-muted-foreground/60"
            >
              <title>Selected</title>
              <path d="M20 6 9 17l-5-5" />
            </svg>
          )}
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const fruits = ["Apple", "Banana", "Blueberry", "Grapes"];
    const value = fruits[useTick(active, 900) % fruits.length];
    return (
      <Inert>
        <Listbox aria-label="Fruit" items={fruits} value={value} className="w-48" />
      </Inert>
    );
  },
};

const radioGroup: Preview = {
  Sketch: () => (
    <div className="flex flex-col gap-3">
      {(["w-20", "w-28", "w-16"] as const).map((width, index) => (
        <div key={width} className="flex items-center gap-2">
          <Dot checked={index === 0} />
          <Bar className={width} />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const items = ["Standard", "Express", "Overnight"];
    const value = items[useTick(active, 800) % 3];
    return (
      <Inert>
        <RadioGroup aria-label="Shipping" value={value}>
          {items.map((item) => (
            <Label key={item}>
              <RadioGroupItem value={item} />
              {item}
            </Label>
          ))}
        </RadioGroup>
      </Inert>
    );
  },
};

const segmentedControl: Preview = {
  Sketch: () => (
    <div className="flex items-center gap-0.5 rounded-lg bg-muted p-0.5">
      {(["w-10", "w-8", "w-12"] as const).map((width, index) => (
        <div
          key={width}
          className={cn(
            "flex h-9 items-center justify-center rounded-md px-3",
            index === 0 && "bg-background shadow-xs",
          )}
        >
          <Bar className={width} />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    // The indicator slides from one package manager to the next a tick.
    const items = ["pnpm", "npm", "yarn", "bun"];
    const value = items[useTick(active, 900) % items.length];
    return (
      <Inert>
        <SegmentedControl aria-label="Package manager" value={value}>
          {items.map((item) => (
            <SegmentedControlItem key={item} value={item}>
              {item}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </Inert>
    );
  },
};

const rating: Preview = {
  Sketch: () => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} filled={star <= 3} />
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const value = (useTick(active, 450) + 3) % 6;
    return (
      <Inert>
        <Rating aria-label="Rating" value={value} readOnly />
      </Inert>
    );
  },
};

const select: Preview = {
  Sketch: () => (
    <SketchInput>
      <Bar className="w-24" />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="ml-auto size-4 text-muted-foreground/60"
      >
        <title>Open</title>
        <path d="m6 9 6 6 6-6" />
      </svg>
    </SketchInput>
  ),
  Live: ({ active }) => {
    // Steps through the fruits, one a tick, and starts over.
    const fruits = ["Apple", "Banana", "Blueberry", "Grapes"];
    const value = fruits[useTick(active, 900) % fruits.length];
    return (
      <Inert>
        <div className="w-48">
          <Select items={fruits} value={value}>
            <SelectTrigger aria-label="Fruit" />
          </Select>
        </div>
      </Inert>
    );
  },
};

const slider: Preview = {
  Sketch: () => (
    <div className="relative flex h-4 w-48 items-center">
      <div className="h-1.5 w-full rounded-full bg-muted-foreground/20" />
      <div className="absolute h-1.5 w-3/5 rounded-full bg-primary" />
      <div className="absolute left-3/5 size-4 -translate-x-1/2 rounded-full border bg-background shadow-xs" />
    </div>
  ),
  Live: ({ active }) => {
    // A triangle wave from 20 to 80 and back, starting at 60.
    const step = (useTick(active, 40) + 40) % 120;
    const value = 20 + (step < 60 ? step : 120 - step);
    return (
      <Inert>
        <Slider aria-label="Volume" value={value} className="w-48" />
      </Inert>
    );
  },
};

const switch_: Preview = {
  Sketch: () => (
    <div className="flex w-44 flex-col gap-3">
      {(["w-24", "w-16"] as const).map((width, index) => (
        <div key={width} className="flex items-center justify-between gap-4">
          <Bar className={width} />
          <Toggle on={index === 0} />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 900);
    return (
      <Inert>
        <div className="flex w-44 flex-col gap-3">
          {["Wi-Fi", "Bluetooth"].map((item, index) => (
            <Label key={item} className="justify-between">
              {item}
              <Switch checked={(tick + index) % 2 === 0} />
            </Label>
          ))}
        </div>
      </Inert>
    );
  },
};

const dialog: Preview = {
  Sketch: () => (
    <div className="relative grid h-32 w-56 place-items-center overflow-hidden rounded-lg border bg-background">
      <div className="absolute inset-0 flex flex-col gap-2 p-3 opacity-40">
        <Bar className="w-20" />
        <Bar className="w-32" />
        <Bar className="w-24" />
      </div>
      <div className="relative flex w-40 flex-col gap-2 rounded-lg border bg-popover p-3 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="h-2 w-16 rounded-full bg-foreground/50" />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="size-3 text-muted-foreground/60"
          >
            <title>Close</title>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </div>
        <Bar className="w-28" />
        <div className="flex justify-end gap-1.5 pt-1">
          <div className="h-5 w-10 rounded-md border bg-background" />
          <div className="h-5 w-12 rounded-md bg-primary" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    // Open for two ticks, closed for one, so the dialog scales in and out over a page. The content
    // renders in place, not in the top layer, so it stays inside the card, drawn at 3/4 size in a box
    // that matches the scaled size, since scaling leaves the layout box as it was.
    const open = useTick(active, 1200) % 3 !== 2;
    return (
      <Inert>
        <div className="h-36 w-60">
          <div className="relative h-48 w-80 origin-top-left scale-75 overflow-hidden rounded-lg border bg-background">
            <div className="flex flex-col gap-2 p-4">
              <Bar className="w-24" />
              <Bar className="w-56" />
              <Bar className="w-44" />
              <Bar className="w-48" />
            </div>
            <div
              className={cn(
                "absolute inset-0 bg-background/80 backdrop-blur-sm transition duration-(--duration-normal) ease-out",
                !open && "opacity-0",
              )}
            />
            <Dialog open={open} modal={false}>
              <DialogContent inline initialFocus="none" backdrop={false} className="absolute">
                <DialogHeader>
                  <DialogTitle>Invite your team</DialogTitle>
                  <DialogDescription>Work on projects together.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose size="sm">Cancel</DialogClose>
                  <DialogClose size="sm" variant="default">
                    Invite
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </Inert>
    );
  },
};

const field: Preview = {
  Sketch: () => (
    <div className="flex flex-col gap-2">
      <div className="h-2 w-12 rounded-full bg-foreground/50" />
      <SketchInput>
        <Bar className="w-24" />
      </SketchInput>
      <Bar className="w-32" />
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 120);
    return (
      <Inert>
        <Field className="w-56">
          <FieldLabel>Username</FieldLabel>
          <Input value={active ? typed("ada", tick, 12) : "ada"} readOnly />
          <FieldDescription>Your public handle.</FieldDescription>
        </Field>
      </Inert>
    );
  },
};

const label: Preview = {
  Sketch: () => (
    <div className="flex items-center gap-2">
      <Box checked />
      <div className="h-2 w-28 rounded-full bg-foreground/50" />
    </div>
  ),
  Live: ({ active }) => {
    const checked = useTick(active, 900) % 2 === 0;
    return (
      <Inert>
        <Label>
          <Checkbox checked={checked} />
          Accept the terms
        </Label>
      </Inert>
    );
  },
};

// Live: a real preference, saved nowhere, that flips between two densities. The rows and the
// control both follow it: the rows by the attribute, in CSS.
const densities = ["comfortable", "compact"] as const;
const previewDensity = createPreference({
  values: densities,
  defaultValue: "comfortable",
  attribute: "data-density",
});

const preferences: Preview = {
  Sketch: () => (
    <div className="flex w-52 flex-col gap-3 rounded-lg border bg-background p-3 shadow-xs">
      {[true, false, true].map((on, index) => (
        <div key={index} className="flex items-center justify-between">
          <Bar className={index === 1 ? "w-24" : "w-16"} />
          <Toggle on={on} />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const density = densities[useTick(active, 1200) % densities.length] ?? "comfortable";
    useEffect(() => {
      previewDensity.set(density);
    }, [density]);
    return (
      <Inert>
        <Preferences preferences={[previewDensity]}>
          <SegmentedControl aria-label="Density" size="sm" value={density}>
            <SegmentedControlItem value="comfortable">Comfortable</SegmentedControlItem>
            <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
          </SegmentedControl>
          <div className="h-24">
            <ul className="w-52 divide-y rounded-lg border bg-background text-xs">
              {["Roadmap.pdf", "Checklist.md", "Photos.zip"].map((file) => (
                <li
                  key={file}
                  className="px-3 py-2 transition-all duration-(--duration-normal) in-data-[density=compact]:py-0.5"
                >
                  {file}
                </li>
              ))}
            </ul>
          </div>
        </Preferences>
      </Inert>
    );
  },
};

const card: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col gap-3 rounded-xl border bg-card p-4 shadow-xs">
      <div className="flex flex-col gap-2">
        <div className="h-2 w-16 rounded-full bg-foreground/50" />
        <Bar className="w-32" />
      </div>
      <Bar className="w-24" />
      <div className="h-6 w-14 self-end rounded-md bg-primary" />
    </div>
  ),
  Live: () => (
    <Inert>
      <Card size="sm" className="w-56">
        <CardHeader>
          <CardTitle>Invite your team</CardTitle>
          <CardDescription>Work on projects together.</CardDescription>
        </CardHeader>
        <CardFooter className="justify-end">
          <Button size="sm">Invite</Button>
        </CardFooter>
      </Card>
    </Inert>
  ),
};

// The home-page card's preview area is muted, like the icon's tile, so both sit on the background
// color to keep the tile visible.
const empty: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col items-center gap-2 rounded-xl border border-dashed bg-background px-4 py-5">
      <div className="mb-1 grid size-8 place-items-center rounded-lg bg-muted">
        <div className="size-3.5 rounded-xs bg-muted-foreground/40" />
      </div>
      <div className="h-2 w-16 rounded-full bg-foreground/50" />
      <Bar className="w-28" />
      <div className="mt-1 h-6 w-14 rounded-md bg-primary" />
    </div>
  ),
  Live: () => (
    <Inert>
      <div className="flex w-56 rounded-xl bg-background">
        <Empty bordered>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
              </svg>
            </EmptyMedia>
            <EmptyTitle>No projects yet</EmptyTitle>
            <EmptyDescription>Create your first one.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    </Inert>
  ),
};

// Live: the real trigger and panel, opening and closing on a loop, so the panel's height animates.
const collapsible: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col gap-1 rounded-lg border p-1">
      <div className="flex h-8 items-center justify-between px-2">
        <Bar className="w-20 bg-muted-foreground/40" />
        <svg viewBox="0 0 24 24" fill="none" className="size-4 stroke-muted-foreground">
          <title>Open</title>
          <path d="m6 15 6-6 6 6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex flex-col gap-2 px-2 pb-2">
        <Bar className="w-32" />
        <Bar className="w-24" />
        <Bar className="w-28" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 900);
    const open = !active || tick % 4 !== 3;
    return (
      <Inert>
        <div className="flex h-36 w-52 flex-col">
          <div className="rounded-lg border p-1">
            <Collapsible open={open}>
              <CollapsibleTrigger size="sm" className="w-full">
                Order #4189
              </CollapsibleTrigger>
              <CollapsiblePanel keepMounted>
                <ul className="flex flex-col gap-1 px-3 pt-1 pb-2">
                  <li>2 × Linen shirt</li>
                  <li>1 × Canvas tote</li>
                  <li>1 × Wool socks</li>
                </ul>
              </CollapsiblePanel>
            </Collapsible>
          </div>
        </div>
      </Inert>
    );
  },
};

const separator: Preview = {
  Sketch: () => (
    <div className="flex w-44 flex-col gap-3">
      <Bar className="w-24" />
      <div className="h-px w-full bg-border" />
      <div className="flex h-4 items-center gap-3">
        <Bar className="w-8" />
        <div className="h-full w-px bg-border" />
        <Bar className="w-10" />
        <div className="h-full w-px bg-border" />
        <Bar className="w-6" />
      </div>
    </div>
  ),
  Live: () => (
    <Inert>
      <div className="flex w-44 flex-col gap-3 text-sm">
        <span className="font-medium">roop</span>
        <Separator />
        <div className="flex h-4 items-center gap-3 text-muted-foreground">
          Docs
          <Separator orientation="vertical" />
          Blog
          <Separator orientation="vertical" />
          Source
        </div>
      </div>
    </Inert>
  ),
};

// Live: a card's skeletons give way to the person they stood for, then come back.
const skeleton: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col gap-3 rounded-lg border bg-card p-4 shadow-xs">
      <div className="flex items-center gap-3">
        <div className="size-8 shrink-0 rounded-full bg-muted-foreground/25" />
        <div className="flex flex-col gap-2">
          <Bar className="w-20" />
          <Bar className="w-14" />
        </div>
      </div>
      <Bar className="w-full" />
      <Bar className="w-2/3" />
    </div>
  ),
  Live: ({ active }) => {
    const loaded = useTick(active, 1600) % 2 === 1;
    return (
      <Inert>
        <div className="flex w-48 flex-col gap-3 rounded-lg border bg-card p-4 text-xs shadow-xs">
          <div className="flex items-center gap-3">
            {loaded ? (
              <Avatar>
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
            ) : (
              <Skeleton shape="circle" className="size-8 shrink-0" />
            )}
            <div className="flex flex-col">
              {loaded ? (
                <>
                  <span className="font-medium">Ada Lovelace</span>
                  <span className="text-muted-foreground">Owner</span>
                </>
              ) : (
                <>
                  <Skeleton className="my-0.5 h-3 w-20" />
                  <Skeleton className="my-0.5 h-3 w-14" />
                </>
              )}
            </div>
          </div>
          {loaded ? <span>Joined in March 2026</span> : <Skeleton className="my-0.5 h-3 w-full" />}
        </div>
      </Inert>
    );
  },
};

// Live: "Thanks @ko" types out in a single-line field while the suggestions below the @ narrow to
// the match. The menu opens only for real typing, so the list here is drawn with the popup's own
// tokens.
const mentionPeople = ["Kofi Mensah", "Kira Holt"];

const triggerMenu: Preview = {
  Sketch: () => (
    <div className="flex flex-col gap-1">
      <SketchInput>
        <Bar className="w-10" />
        <div className="text-xs font-medium text-muted-foreground">@</div>
        <div className="h-4 w-px bg-foreground" />
      </SketchInput>
      <div className="ms-12 flex w-36 flex-col gap-1 rounded-lg border bg-popover p-1 shadow-xs">
        <div className="flex h-6 items-center rounded-sm bg-accent px-2">
          <Bar className="w-16" />
        </div>
        <div className="flex h-6 items-center px-2">
          <Bar className="w-12" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 350);
    const query = typed("ko", tick, 6);
    const matches = mentionPeople.filter((person) => person.toLowerCase().includes(query));
    return (
      <Inert>
        <div className="flex h-36 w-56 flex-col gap-1">
          <TriggerMenu triggers={[{ char: "@" }]}>
            <TriggerMenuInput
              render={<input />}
              aria-label="Message"
              value={`Thanks @${query}`}
              readOnly
            />
          </TriggerMenu>
          <div className="ms-14 flex w-40 flex-col rounded-xl border bg-popover p-1 text-sm text-popover-foreground shadow-md">
            {matches.map((person, index) => (
              <div
                key={person}
                className={cn(
                  "rounded-md px-2 py-1.5",
                  index === 0 && "bg-accent text-accent-foreground",
                )}
              >
                {person}
              </div>
            ))}
          </div>
        </div>
      </Inert>
    );
  },
};

const tokenAda = { type: "mention", value: "ada", label: "Ada", id: "ada" };
const tokenFile = { type: "file", value: "src/routes.ts", label: "routes.ts", id: "routes" };

// Live: types a request a step at a tick, mentioning Ada and attaching a file that loads, then
// holds the finished message and starts over.
const tokenInputSteps: TokenInputValue[] = [
  ["Ask "],
  ["Ask ", tokenAda],
  ["Ask ", tokenAda, " to review "],
  ["Ask ", tokenAda, " to review ", { ...tokenFile, status: "pending" }],
  ["Ask ", tokenAda, " to review ", { ...tokenFile, status: "pending" }],
  ["Ask ", tokenAda, " to review ", tokenFile],
];

const tokenInput: Preview = {
  Sketch: () => (
    <div className="flex h-20 w-56 flex-col gap-2 rounded-md border bg-background p-3 shadow-xs">
      <div className="flex items-center gap-1.5">
        <Bar className="w-6" />
        <div className="h-4 w-10 shrink-0 rounded-sm bg-secondary" />
        <Bar className="w-14" />
      </div>
      <div className="flex items-center gap-1.5">
        <div className="h-4 w-14 shrink-0 rounded-sm bg-secondary" />
        <Bar className="w-10" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const step = useTick(active, 600) % (tokenInputSteps.length + 4);
    const last = tokenInputSteps[tokenInputSteps.length - 1];
    const value = active ? (tokenInputSteps[step] ?? last) : last;
    return (
      <Inert>
        <TokenInput value={value} readOnly>
          <TokenInputEditor aria-label="Message" className="w-56" />
        </TokenInput>
      </Inert>
    );
  },
};

// Live: the tooltip moves along a row of icon buttons, one a tick, like a pointer resting on each in
// turn. Each tooltip is a real popup in the top layer, so it opens only while the card is active.
const tooltipTools = [
  { label: "Bold", path: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" },
  { label: "Italic", path: "M19 4h-9M14 20H5M15 4 9 20" },
  { label: "Underline", path: "M6 4v6a6 6 0 0 0 12 0V4M4 20h16" },
];

const tooltip: Preview = {
  Sketch: () => (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex h-6 w-20 items-center justify-center rounded-md bg-foreground">
        <div className="h-2 w-12 rounded-full bg-background/60" />
        <div className="absolute top-full size-2 -translate-y-1/2 rotate-45 rounded-xs bg-foreground" />
      </div>
      <div className="flex items-center gap-1">
        {["w-3", "w-2", "w-3"].map((width, index) => (
          <div
            key={index}
            className={cn(
              "flex size-9 items-center justify-center rounded-md",
              index === 1 ? "bg-accent" : "bg-transparent",
            )}
          >
            <Bar className={width} />
          </div>
        ))}
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const current = useTick(active, 900) % tooltipTools.length;
    return (
      <Inert>
        <div className="flex h-24 items-end gap-1">
          {tooltipTools.map((tool, index) => (
            <Tooltip key={tool.label} open={active && index === current}>
              <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={tool.path} />
                </svg>
              </TooltipTrigger>
              <TooltipContent>
                <TooltipArrow />
                {tool.label}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </Inert>
    );
  },
};

// Live: a real Alert that reports a failed upload, then the retry that worked.
const alert: Preview = {
  Sketch: () => (
    <div className="flex w-56 gap-2 rounded-lg border bg-card p-4 shadow-xs">
      <div className="size-4 shrink-0 rounded-full bg-muted-foreground/40" />
      <div className="flex flex-col gap-2 pt-1">
        <div className="h-2 w-20 rounded-full bg-foreground/50" />
        <Bar className="w-36" />
        <Bar className="w-28" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const uploaded = useTick(active, 1500) % 2 === 1;
    return (
      <Inert>
        <Alert variant={uploaded ? "default" : "destructive"} className="w-64">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <title>{uploaded ? "Done" : "Error"}</title>
            <circle cx="12" cy="12" r="10" />
            <path d={uploaded ? "m8 12 3 3 5-6" : "M12 8v4M12 16h.01"} />
          </svg>
          <AlertTitle>{uploaded ? "Upload complete" : "Upload failed"}</AlertTitle>
          <AlertDescription>
            {uploaded ? "Your photo is ready to share." : "Retrying in a moment."}
          </AlertDescription>
        </Alert>
      </Inert>
    );
  },
};

// Live: a dialog asking "Delete this project?" scales in over a dimmed page, Cancel takes focus,
// then focus moves to Delete, and it starts over. The real dialog is modal and would make the page
// inert, so the preview draws it with the content's own tokens around real Buttons.
const alertDialog: Preview = {
  Sketch: () => (
    <div className="flex w-52 flex-col gap-4 rounded-xl border bg-card p-4 shadow-lg">
      <div className="flex flex-col gap-2">
        <div className="h-2 w-28 rounded-full bg-foreground/50" />
        <Bar className="w-40" />
        <Bar className="w-32" />
      </div>
      <div className="flex justify-end gap-2">
        <div className="flex h-7 w-14 items-center justify-center rounded-md border bg-background">
          <Bar className="w-7" />
        </div>
        <div className="flex h-7 w-14 items-center justify-center rounded-md bg-destructive">
          <div className="h-2 w-7 rounded-full bg-destructive-foreground/60" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    // 0: just opened, Cancel focused. 1-2: Delete focused. 3: closed for a beat.
    const step = useTick(active, 900) % 4;
    return (
      <Inert>
        <div className="grid h-36 w-64 place-items-center rounded-lg bg-background/80">
          <div
            className={cn(
              "flex w-60 flex-col gap-4 rounded-xl border bg-card p-4 text-card-foreground shadow-lg",
              "transition duration-(--duration-normal) ease-out",
              step === 3 && "scale-95 opacity-0",
            )}
          >
            <div className="flex flex-col gap-1">
              <div className="text-sm font-semibold">Delete this project?</div>
              <div className="text-xs text-muted-foreground">
                Its files and history are removed for good.
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <div className={cn("rounded-lg", step === 0 && "ring-3 ring-ring")}>
                <Button variant="outline" size="sm">
                  Cancel
                </Button>
              </div>
              <div className={cn("rounded-lg", (step === 1 || step === 2) && "ring-3 ring-ring")}>
                <Button variant="destructive" size="sm">
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Inert>
    );
  },
};

// Live: a real trigger on a small page; the sheet, drawn with the drawer's own tokens, rises over a
// dimmed page, rests, and drops away. A real Drawer would take over the whole screen.
const drawer: Preview = {
  Sketch: () => (
    <div className="relative flex h-36 w-56 flex-col gap-2 overflow-hidden rounded-xl border bg-background p-3 shadow-xs">
      <Bar className="w-24" />
      <Bar className="w-32" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 rounded-t-2xl border-t bg-popover px-3 pt-2 pb-3 shadow-lg">
        <div className="h-1 w-8 self-center rounded-full bg-muted-foreground/30" />
        <Bar className="w-20" />
        <div className="h-6 rounded-md bg-primary" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    // Open for three ticks, closed for one; tick 0 shows it open.
    const open = useTick(active, 900) % 4 !== 3;
    return (
      <Inert>
        <div className="relative flex h-36 w-56 flex-col items-start gap-2 overflow-hidden rounded-xl border bg-background p-3">
          <DrawerTrigger size="sm">Open drawer</DrawerTrigger>
          <div
            className={cn(
              "absolute inset-0 bg-foreground/20 transition duration-(--duration-slow) ease-out dark:bg-background/70",
              open ? "opacity-100" : "opacity-0",
            )}
          />
          <div
            className={cn(
              "absolute inset-x-0 bottom-0 flex flex-col gap-1 rounded-t-2xl border-t bg-popover px-3 pt-2 pb-3 text-start text-popover-foreground shadow-lg",
              "transition duration-(--duration-slow) ease-out",
              open ? "translate-y-0" : "translate-y-full",
            )}
          >
            <div className="h-1 w-8 self-center rounded-full bg-muted-foreground/30" />
            <div className="text-sm font-semibold">Edit profile</div>
            <div className="text-xs text-muted-foreground">Changes show on your page.</div>
          </div>
        </div>
      </Inert>
    );
  },
};

// A ToastRegion always renders in the top layer, at the viewport's edge, so a real one can't sit
// inside a card. The live preview draws the stack instead: a new toast slides in front every tick,
// pushing the older ones back, smaller.
const toastPreviewMessages = [
  { title: "Changes saved", tone: "text-foreground", path: "m9 12 2 2 4-4" },
  { title: "Payment failed", tone: "text-destructive", path: "m15 9-6 6M9 9l6 6" },
  { title: "Invite sent", tone: "text-foreground", path: "M12 16v-4M12 8h.01" },
] as const;

function ToastPreviewCard({
  title,
  tone,
  path,
  className,
}: (typeof toastPreviewMessages)[number] & { className?: string }) {
  return (
    <div
      className={cn(
        "flex w-56 items-center gap-2.5 rounded-xl border bg-popover p-3 text-popover-foreground shadow-lg",
        "transition-all duration-(--duration-slow) ease-out",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        className={cn("size-4 shrink-0", tone)}
      >
        <title>{title}</title>
        <circle cx="12" cy="12" r="10" />
        <path d={path} />
      </svg>
      <span className="truncate text-xs font-medium">{title}</span>
    </div>
  );
}

const toastPreview: Preview = {
  Sketch: () => (
    <div className="relative flex h-20 w-52 flex-col items-center justify-end">
      <div className="absolute bottom-4 h-12 w-44 rounded-xl border bg-background shadow-xs" />
      <div className="absolute bottom-2 h-12 w-48 rounded-xl border bg-background shadow-xs" />
      <div className="relative flex h-12 w-52 items-center gap-2 rounded-xl border bg-background px-3 shadow-sm">
        <div className="size-4 shrink-0 rounded-full bg-muted-foreground/25" />
        <div className="flex flex-col gap-1.5">
          <Bar className="w-24" />
          <Bar className="w-16" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 1400);
    const order = [0, 1, 2].map(
      (back) => toastPreviewMessages[(tick + back) % toastPreviewMessages.length],
    );
    const [front, middle, last] = order;
    if (!front || !middle || !last) return null;
    return (
      <Inert>
        <div className="relative flex h-20 w-56 flex-col items-center justify-end">
          <ToastPreviewCard {...last} className="absolute bottom-5 scale-90 opacity-60" />
          <ToastPreviewCard {...middle} className="absolute bottom-2.5 scale-95" />
          <ToastPreviewCard
            key={tick}
            {...front}
            className="relative starting:translate-y-full starting:opacity-0"
          />
        </div>
      </Inert>
    );
  },
};

// Live: a real Command whose search types out "set" while the list narrows to the match, with the
// letters it matched in bold and the best match highlighted.
const commandPreviewItems = ["Calendar", "Search emoji", "Settings", "Profile"];

const command: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col rounded-lg border bg-popover shadow-xs">
      <div className="flex h-8 items-center gap-2 border-b px-2.5">
        <div className="size-2.5 rounded-full border-2 border-muted-foreground/40" />
        <Bar className="w-16" />
      </div>
      <div className="flex flex-col gap-1 p-1">
        <Bar className="mx-2 my-1 w-10 bg-muted-foreground/40" />
        <div className="flex h-6 items-center gap-2 rounded-sm bg-accent px-2">
          <Bar className="w-20" />
        </div>
        <div className="flex h-6 items-center px-2">
          <Bar className="w-14" />
        </div>
        <div className="flex h-6 items-center px-2">
          <Bar className="w-24" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 400);
    const query = typed("set", tick, 6);
    return (
      <Inert>
        <div className="flex h-44 w-60 flex-col">
          <Command query={query}>
            <CommandInput aria-label="Search commands" placeholder="Search…" readOnly />
            <CommandList className="max-h-32">
              <CommandGroup>
                <CommandGroupLabel>Suggestions</CommandGroupLabel>
                {commandPreviewItems.map((item) => (
                  <CommandItem key={item} value={item}>
                    <CommandItemText>{item}</CommandItemText>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      </Inert>
    );
  },
};

// Live: the trigger opens a real panel, which closes and reopens on a loop. It renders `inline`,
// under the trigger in the card, so it stays inside the preview, and takes no focus.
const popover: Preview = {
  Sketch: () => (
    <div className="flex flex-col items-center gap-1">
      <div className="flex h-8 w-20 items-center justify-center rounded-md border bg-background shadow-xs">
        <Bar className="w-10" />
      </div>
      <div className="size-2.5 translate-y-1.5 rotate-45 border-t border-l bg-popover" />
      <div className="flex w-44 flex-col gap-2 rounded-lg border bg-popover p-3 shadow-xs">
        <Bar className="w-20 bg-muted-foreground/40" />
        <Bar className="w-32" />
        <Bar className="w-24" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 900);
    const open = active && tick % 4 !== 3;
    return (
      <Inert>
        <div className="flex h-40 w-56 flex-col items-center gap-2">
          <Popover open={open}>
            <PopoverTrigger size="sm">Share</PopoverTrigger>
            <PopoverContent inline initialFocus="none" className="w-56">
              <PopoverHeader>
                <PopoverTitle>Share this page</PopoverTitle>
                <PopoverDescription>Anyone with the link can view it.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>
      </Inert>
    );
  },
};

// Live: the pointer rests on a link in a line of text, and its profile card opens below it with an
// arrow, then closes, on a loop. The card is a real popup in the top layer, so it opens only while
// the card is active.
const hoverCard: Preview = {
  Sketch: () => (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-1.5">
        <Bar className="w-8" />
        <Bar className="w-10 bg-foreground/60" />
        <Bar className="w-12" />
      </div>
      <div className="size-2.5 translate-y-1.5 rotate-45 border-t border-l bg-popover" />
      <div className="flex w-44 gap-2 rounded-lg border bg-popover p-3 shadow-xs">
        <div className="size-6 shrink-0 rounded-full bg-muted" />
        <div className="flex flex-col gap-2">
          <Bar className="w-16 bg-muted-foreground/40" />
          <Bar className="w-24" />
          <Bar className="w-20" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 900);
    const open = active && tick % 4 !== 3;
    return (
      <Inert>
        <div className="flex h-40 w-56 flex-col items-center">
          <div className="text-sm text-muted-foreground">
            Notes by{" "}
            <HoverCard open={open}>
              {/* A span, not a link: the whole tile is already a link, and links can't nest. */}
              <HoverCardTrigger render={<span />}>@ada</HoverCardTrigger>
              <HoverCardContent sideOffset={10} className="w-56">
                <HoverCardArrow />
                <div className="flex gap-3">
                  <Avatar>
                    <AvatarFallback>AL</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-1">
                    <p className="font-medium">Ada Lovelace</p>
                    <p className="text-muted-foreground">Writes about the Analytical Engine.</p>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
          </div>
        </div>
      </Inert>
    );
  },
};

const menuPreviewItems = [
  { label: "Profile", keys: "mod+shift+p" },
  { label: "Billing", keys: "mod+b" },
  { label: "Settings", keys: "mod+," },
];

// Live: a real trigger over a drawn panel, since a real menu opens in the top layer, outside the
// card. The highlight steps down the items, then onto Log out, and starts over.
const menu: Preview = {
  Sketch: () => (
    <div className="flex flex-col items-start gap-1">
      <div className="flex h-8 w-20 items-center justify-center rounded-md border bg-background shadow-xs">
        <Bar className="w-10" />
      </div>
      <div className="flex w-44 flex-col gap-1 rounded-lg border bg-popover p-1 shadow-xs">
        <div className="flex h-6 items-center gap-2 rounded-sm bg-accent px-2">
          <Bar className="w-14" />
          <Bar className="ms-auto w-6 bg-muted-foreground/40" />
        </div>
        <div className="flex h-6 items-center gap-2 px-2">
          <Bar className="w-12" />
          <Bar className="ms-auto w-6 bg-muted-foreground/40" />
        </div>
        <div className="mx-1 h-px bg-border" />
        <div className="flex h-6 items-center px-2">
          <Bar className="w-16 bg-destructive/40" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const highlighted = useTick(active, 700) % (menuPreviewItems.length + 1);
    return (
      <Inert>
        <div className="flex h-44 w-52 flex-col items-start gap-1">
          <Menu>
            <MenuTrigger size="sm">My account</MenuTrigger>
          </Menu>
          <div className="flex w-52 flex-col rounded-xl border bg-popover p-1 text-sm text-popover-foreground shadow-md">
            {menuPreviewItems.map((item, index) => (
              <div
                key={item.label}
                className={cn(
                  "flex items-center gap-2 rounded-md px-2 py-1.5",
                  index === highlighted && "bg-accent text-accent-foreground",
                )}
              >
                {item.label}
                <Kbd keys={item.keys} className="ms-auto" />
              </div>
            ))}
            <div className="-mx-1 my-1 h-px bg-border" />
            <div
              className={cn(
                "rounded-md px-2 py-1.5 text-destructive",
                highlighted === menuPreviewItems.length && "bg-destructive/10",
              )}
            >
              Log out
            </div>
          </div>
        </div>
      </Inert>
    );
  },
};

const menubarPreviewMenus = [
  { label: "File", items: ["New window", "Open…", "Export"] },
  { label: "Edit", items: ["Undo", "Cut", "Copy", "Paste"] },
  { label: "View", items: ["Zoom in", "Zoom out"] },
];

// Live: a real bar over drawn highlights and panels, since a real menu opens in the top layer,
// outside the card. The open menu steps from File to Edit to View, as the arrow keys would.
const menubar: Preview = {
  Sketch: () => (
    <div className="flex flex-col items-start gap-1">
      <div className="flex h-8 items-center gap-1 rounded-md border bg-background p-1 shadow-xs">
        <div className="flex h-6 items-center rounded-sm bg-accent px-2">
          <Bar className="w-6" />
        </div>
        <div className="flex h-6 items-center px-2">
          <Bar className="w-6" />
        </div>
        <div className="flex h-6 items-center px-2">
          <Bar className="w-8" />
        </div>
      </div>
      <div className="flex w-36 flex-col gap-1 rounded-lg border bg-popover p-1 shadow-xs">
        <div className="flex h-6 items-center rounded-sm bg-accent px-2">
          <Bar className="w-14" />
        </div>
        <div className="flex h-6 items-center px-2">
          <Bar className="w-10" />
        </div>
        <div className="mx-1 h-px bg-border" />
        <div className="flex h-6 items-center px-2">
          <Bar className="w-12" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const open = useTick(active, 900) % menubarPreviewMenus.length;
    return (
      <Inert>
        <div className="flex h-44 w-60 flex-col items-start">
          <Menubar>
            {menubarPreviewMenus.map((entry, index) => (
              <Menu key={entry.label}>
                <div className="relative isolate">
                  {index === open && (
                    <div className="absolute inset-0 -z-10 rounded-md bg-accent" />
                  )}
                  <MenubarTrigger>{entry.label}</MenubarTrigger>
                  {index === open && (
                    <div className="absolute start-0 top-full mt-2 flex w-40 flex-col rounded-xl border bg-popover p-1 text-sm text-popover-foreground shadow-md">
                      {entry.items.map((item, itemIndex) => (
                        <div
                          key={item}
                          className={cn(
                            "rounded-md px-2 py-1.5",
                            itemIndex === 0 && "bg-accent text-accent-foreground",
                          )}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Menu>
            ))}
          </Menubar>
        </div>
      </Inert>
    );
  },
};

const kbd: Preview = {
  Sketch: () => (
    <div className="flex items-center gap-2">
      {["w-6", "w-5", "w-9"].map((width) => (
        <div
          key={width}
          className="flex h-6 items-center justify-center rounded-sm bg-muted px-1.5"
        >
          <Bar className={width} />
        </div>
      ))}
    </div>
  ),
  Live: () => (
    <Inert>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        Search
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </div>
    </Inert>
  ),
};

// Live: real Tabs on a loop, so the pill slides from tab to tab and each panel fades in.
const tabsLabels = ["Account", "Password", "Billing"] as const;

const tabs: Preview = {
  Sketch: () => (
    <div className="flex w-56 flex-col gap-3">
      <div className="flex gap-1 rounded-lg bg-muted p-1">
        <div className="flex h-7 flex-1 items-center justify-center rounded-md bg-background shadow-xs">
          <Bar className="w-10 bg-muted-foreground/40" />
        </div>
        <div className="flex h-7 flex-1 items-center justify-center">
          <Bar className="w-10" />
        </div>
        <div className="flex h-7 flex-1 items-center justify-center">
          <Bar className="w-8" />
        </div>
      </div>
      <div className="flex flex-col gap-2 px-1">
        <Bar className="w-40" />
        <Bar className="w-28" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const value = tabsLabels[useTick(active, 1100) % tabsLabels.length] ?? "Account";
    return (
      <Inert>
        <Tabs value={value} className="w-64">
          <TabsList aria-label="Settings" className="w-full">
            {tabsLabels.map((label) => (
              <TabsTab key={label} value={label} className="flex-1">
                {label}
              </TabsTab>
            ))}
          </TabsList>
          {tabsLabels.map((label) => (
            <TabsPanel key={label} value={label}>
              <p className="px-1 text-muted-foreground">
                {label === "Account"
                  ? "Manage your name and email."
                  : label === "Password"
                    ? "Choose a new password."
                    : "Update your card details."}
              </p>
            </TabsPanel>
          ))}
        </Tabs>
      </Inert>
    );
  },
};

// Live: a real Pagination, inert, whose current page steps from 1 to 10 and starts over. With no
// siblings the range keeps the same five entries, so the row doesn't change width as it goes.
const pagination: Preview = {
  Sketch: () => (
    <div className="flex items-center gap-1">
      {[0, 1, 2, 3, 4, 5, 6].map((index) => (
        <div
          key={index}
          className={cn(
            "grid size-8 place-items-center rounded-md",
            index === 1 && "border bg-background shadow-xs",
          )}
        >
          <Bar className={index === 1 ? "w-3 bg-muted-foreground/40" : "w-3"} />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const page = (useTick(active, 900) % 10) + 1;
    return (
      <Inert>
        <Pagination aria-label="Pagination" pageCount={10} page={page} siblings={0}>
          <PaginationList>
            {({ items }) => (
              <>
                <PaginationItem>
                  <PaginationPrevious size="icon" aria-label="Previous page">
                    <PreviewChevron />
                  </PaginationPrevious>
                </PaginationItem>
                {items.map((item) => (
                  <PaginationItem key={item}>
                    {typeof item === "number" ? (
                      <PaginationLink page={item} />
                    ) : (
                      <PaginationEllipsis />
                    )}
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext size="icon" aria-label="Next page">
                    <PreviewChevron end />
                  </PaginationNext>
                </PaginationItem>
              </>
            )}
          </PaginationList>
        </Pagination>
      </Inert>
    );
  },
};

const navigationMenuPreviewItems = [
  { label: "Guides", links: ["Introduction", "Installation", "Theming"], wide: false },
  { label: "Components", links: ["Alert Dialog", "Hover Card", "Progress", "Tabs"], wide: true },
];

// Live: a real bar over a drawn highlight and panel, since a real panel opens in the top layer,
// outside the card. The open panel steps from Getting started to Components and resizes, as the
// viewport does.
const navigationMenu: Preview = {
  Sketch: () => (
    <div className="flex flex-col items-start gap-1.5">
      <div className="flex h-9 items-center gap-1 rounded-lg border bg-background p-1 shadow-xs">
        <div className="flex h-7 items-center gap-1 rounded-md bg-accent px-2">
          <Bar className="w-10" />
          <Bar className="w-1.5" />
        </div>
        <div className="flex h-7 items-center gap-1 px-2">
          <Bar className="w-12" />
          <Bar className="w-1.5" />
        </div>
        <div className="flex h-7 items-center px-2">
          <Bar className="w-6" />
        </div>
      </div>
      <div className="grid w-48 grid-cols-2 gap-1 rounded-lg border bg-popover p-1.5 shadow-xs">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className={cn("flex flex-col gap-1 rounded-sm p-1.5", index === 0 && "bg-accent")}
          >
            <Bar className="w-10" />
            <Bar className="w-14 bg-muted-foreground/15" />
          </div>
        ))}
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const open = useTick(active, 1200) % navigationMenuPreviewItems.length;
    const item = navigationMenuPreviewItems[open];
    return (
      <Inert>
        <div className="flex h-44 w-64 flex-col items-start">
          <div className="rounded-lg border bg-background p-1 shadow-xs">
            <NavigationMenu aria-label="Main">
              <NavigationMenuList>
                {navigationMenuPreviewItems.map((entry, index) => (
                  <NavigationMenuItem key={entry.label} className="relative isolate">
                    {index === open && (
                      <div className="absolute inset-0 -z-10 rounded-md bg-accent" />
                    )}
                    <NavigationMenuTrigger>{entry.label}</NavigationMenuTrigger>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          <div
            className={cn(
              "mt-1.5 grid gap-1 rounded-xl border bg-popover p-1.5 text-sm text-popover-foreground shadow-md",
              "transition-all duration-(--duration-normal) ease-out",
              item?.wide ? "w-64 grid-cols-2" : "w-40",
            )}
          >
            {item?.links.map((link, index) => (
              <div
                key={link}
                className={cn(
                  "rounded-md px-2 py-1.5 font-medium",
                  index === 0 && "bg-accent text-accent-foreground",
                )}
              >
                {link}
              </div>
            ))}
          </div>
        </div>
      </Inert>
    );
  },
};

function PreviewChevron({ end }: { end?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={end ? "m9 18 6-6-6-6" : "m15 18-6-6 6-6"} />
    </svg>
  );
}

// Live: a real Stepper, inert, whose current step moves along the row and starts over, so each
// step fills with a check and its line turns primary as the next one becomes current.
const stepperSteps = ["Cart", "Ship", "Pay", "Done"] as const;

const stepper: Preview = {
  Sketch: () => (
    <div className="flex w-56 items-start">
      {stepperSteps.map((step, index) => (
        <div key={step} className="relative flex flex-1 flex-col items-center gap-2">
          <div
            className={cn(
              "size-6 rounded-full border-2 bg-background",
              index === 0 && "border-primary bg-primary",
              index === 1 && "border-primary",
            )}
          />
          <Bar className={index < 2 ? "w-8 bg-muted-foreground/40" : "w-8"} />
          {index < stepperSteps.length - 1 && (
            <div
              className={cn(
                "absolute start-1/2 top-2.75 h-0.5 w-full bg-border bg-clip-content px-5",
                index === 0 && "bg-primary",
              )}
            />
          )}
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const value = stepperSteps[useTick(active, 900) % stepperSteps.length] ?? "Cart";
    return (
      <Inert>
        <Stepper aria-label="Checkout" value={value} className="w-64">
          <StepperList>
            {stepperSteps.map((step, index) => (
              <StepperItem key={step} value={step}>
                <StepperTrigger>
                  <StepperIndicator>{index + 1}</StepperIndicator>
                </StepperTrigger>
                <StepperTitle>{step}</StepperTitle>
                {index < stepperSteps.length - 1 && <StepperSeparator />}
              </StepperItem>
            ))}
          </StepperList>
        </Stepper>
      </Inert>
    );
  },
};

// Live: a real file Tree, inert, that opens its folders one by one, picks a file, then starts over.
const treePaths = ["src/lib/utils.ts", "src/app.tsx"];
const treeSteps = [
  { expanded: ["src"], value: null },
  { expanded: ["src", "src/lib"], value: null },
  { expanded: ["src", "src/lib"], value: "src/lib/utils.ts" },
  { expanded: ["src"], value: "src/app.tsx" },
];

const tree: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col rounded-lg border bg-background p-1 shadow-xs">
      {[
        { indent: "ps-2", width: "w-12" },
        { indent: "ps-7", width: "w-16" },
        { indent: "ps-12", width: "w-20", selected: true },
        { indent: "ps-7", width: "w-14" },
        { indent: "ps-2", width: "w-20" },
      ].map((row, index) => (
        <div
          key={index}
          className={cn(
            "flex h-6 items-center gap-2 rounded-md",
            row.indent,
            row.selected && "bg-accent",
          )}
        >
          <div className="size-3 shrink-0 rounded-xs bg-muted-foreground/40" />
          <Bar className={row.width} />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const step = treeSteps[useTick(active, 900) % treeSteps.length];
    return (
      <Inert>
        <div className="h-36 w-48 rounded-lg border bg-background p-1 shadow-xs">
          <Tree
            aria-label="Files"
            guides
            paths={treePaths}
            expanded={step?.expanded}
            value={step?.value ?? null}
          />
        </div>
      </Inert>
    );
  },
};

// Live: a real Accordion whose open item moves down the list on a loop, so one panel closes as the
// next opens and both heights animate.
const accordionItems = [
  { value: "returns", question: "Returns", answer: "Free within 30 days." },
  { value: "shipping", question: "Shipping", answer: "Five to seven days." },
  { value: "sizing", question: "Sizing", answer: "True to size." },
] as const;

const accordion: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col">
      <div className="flex flex-col gap-2 border-b py-2">
        <div className="flex items-center justify-between">
          <Bar className="w-20 bg-muted-foreground/40" />
          <svg viewBox="0 0 24 24" fill="none" className="size-4 stroke-muted-foreground">
            <title>Open</title>
            <path d="m6 15 6-6 6 6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <Bar className="w-32" />
        <Bar className="w-24" />
      </div>
      {["w-24", "w-16"].map((width) => (
        <div
          key={width}
          className="flex items-center justify-between border-b py-2 last:border-b-0"
        >
          <Bar className={width} />
          <svg viewBox="0 0 24 24" fill="none" className="size-4 stroke-muted-foreground">
            <title>Closed</title>
            <path d="m6 9 6 6 6-6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const open = accordionItems[useTick(active, 1200) % accordionItems.length]?.value ?? "returns";
    return (
      <Inert>
        <div className="flex h-52 w-56 flex-col">
          <Accordion value={[open]}>
            {accordionItems.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionHeader>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>{item.answer}</AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Inert>
    );
  },
};

// Live: a list of tags scrolls itself to the end and back on a loop, through a controller, with
// the scrollbar always in view and the edges fading as content passes them.
const scrollArea: Preview = {
  Sketch: () => (
    <div className="relative flex h-32 w-44 flex-col gap-3 overflow-hidden rounded-lg border bg-background p-3">
      {["w-20", "w-28", "w-16", "w-24", "w-12", "w-32"].map((width) => (
        <Bar key={width} className={width} />
      ))}
      <div className="absolute end-0.5 top-0.5 bottom-0.5 flex w-1.5 flex-col">
        <div className="h-12 rounded-full bg-border" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const [controller] = useState(createScrollAreaController);
    const tick = useTick(active, 1200);
    useEffect(() => {
      if (tick % 2 === 1) controller.scrollToEnd();
      else controller.scrollToStart();
    }, [controller, tick]);
    return (
      <Inert>
        <div className="overflow-hidden rounded-lg border bg-background">
          <ScrollArea type="always" controller={controller} className="h-32 w-44">
            <ScrollAreaViewport>
              <ScrollAreaContent>
                <div className="flex flex-col p-3 text-sm">
                  {Array.from({ length: 12 }, (_, index) => `v1.${12 - index}.0`).map((tag) => (
                    <div key={tag} className="py-0.5">
                      {tag}
                    </div>
                  ))}
                </div>
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaFade edge="top" />
            <ScrollAreaFade edge="bottom" />
            <ScrollAreaScrollbar />
          </ScrollArea>
        </div>
      </Inert>
    );
  },
};

// Live: a real Resizable whose lines move on a loop: the sidebar widens, then the terminal grows.
const resizableLayouts = [
  { files: 35, editor: 60 },
  { files: 50, editor: 60 },
  { files: 50, editor: 35 },
  { files: 35, editor: 35 },
] as const;

const resizable: Preview = {
  Sketch: () => (
    <div className="flex h-32 w-56 overflow-hidden rounded-lg border bg-background shadow-xs">
      <div className="flex w-20 flex-col gap-2 p-3">
        <Bar className="w-10" />
        <Bar className="w-12" />
        <Bar className="w-8" />
      </div>
      <div className="relative w-px bg-border">
        <div className="absolute top-1/2 left-1/2 h-6 w-2.5 -translate-1/2 rounded-xs border bg-background" />
      </div>
      <div className="flex flex-1 flex-col divide-y">
        <div className="flex-1 p-3">
          <Bar className="w-16" />
        </div>
        <div className="h-12 p-3">
          <Bar className="w-10" />
        </div>
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 900);
    const { files, editor } = resizableLayouts[tick % 4] ?? resizableLayouts[0];
    return (
      <Inert>
        <div className="h-32 w-56 overflow-hidden rounded-lg border bg-background text-xs shadow-xs">
          <Resizable layout={[files, 100 - files]}>
            <ResizablePanel>
              <div className="p-3">Files</div>
            </ResizablePanel>
            <ResizableHandle grip aria-label="Resize files" />
            <ResizablePanel>
              <Resizable orientation="vertical" layout={[editor, 100 - editor]}>
                <ResizablePanel>
                  <div className="p-3">Editor</div>
                </ResizablePanel>
                <ResizableHandle aria-label="Resize editor" />
                <ResizablePanel>
                  <div className="p-3">Terminal</div>
                </ResizablePanel>
              </Resizable>
            </ResizablePanel>
          </Resizable>
        </div>
      </Inert>
    );
  },
};

// Live: a real AvatarGroup on a loop, where one more member joins at a time and the count of the
// rest goes down.
const avatarMembers = ["CN", "AL", "GH", "MK", "JS"] as const;

const avatar: Preview = {
  Sketch: () => (
    <div className="flex items-center -space-x-2.5 rounded-lg border bg-background p-3 shadow-xs">
      {["a", "b", "c"].map((key) => (
        <div
          key={key}
          className="size-10 rounded-full bg-muted-foreground/25 ring-2 ring-background"
        />
      ))}
      <div className="grid size-10 place-items-center rounded-full bg-muted ring-2 ring-background">
        <Bar className="w-4" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const shown = 2 + (useTick(active, 900) % (avatarMembers.length - 1));
    const rest = avatarMembers.length + 3 - shown;
    return (
      <Inert>
        <div className="rounded-lg border bg-background p-3 shadow-xs">
          <AvatarGroup size="lg" aria-label="Project members">
            {avatarMembers.slice(0, shown).map((initials) => (
              <Avatar key={initials}>
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount aria-label={`${rest} more`}>+{rest}</AvatarGroupCount>
          </AvatarGroup>
        </div>
      </Inert>
    );
  },
};

// Live: a page's status in a real Badge, which steps from draft to published in a new variant each
// time.
const badgeStatuses = [
  { label: "Published", variant: "default" },
  { label: "Draft", variant: "outline" },
  { label: "In review", variant: "secondary" },
  { label: "Rejected", variant: "destructive" },
  { label: "In review", variant: "secondary" },
] as const;

const badge: Preview = {
  Sketch: () => (
    <div className="flex w-56 items-center justify-between rounded-lg border bg-background p-3 shadow-xs">
      <Bar className="w-20" />
      <div className="flex h-5 w-18 items-center justify-center rounded-4xl bg-primary">
        <div className="h-1.5 w-10 rounded-full bg-primary-foreground/60" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const tick = useTick(active, 1100);
    const { label, variant } = badgeStatuses[tick % badgeStatuses.length] ?? badgeStatuses[0];
    return (
      <Inert>
        <div className="flex w-56 items-center justify-between rounded-lg border bg-background p-3 text-sm shadow-xs">
          Release notes
          <Badge variant={variant}>{label}</Badge>
        </div>
      </Inert>
    );
  },
};

// Live: a real looping Carousel, inert, that moves on to its next slide with the dots following.
const carouselSlides = [
  { title: "Dunes", tint: "bg-chart-1" },
  { title: "Forest", tint: "bg-chart-2" },
  { title: "Glacier", tint: "bg-chart-3" },
  { title: "Canyon", tint: "bg-chart-4" },
];

const carousel: Preview = {
  Sketch: () => (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-3">
        <div className="h-20 w-6 rounded-e-lg border border-s-0 bg-background" />
        <div className="flex h-24 w-36 flex-col justify-end gap-2 rounded-lg border bg-background p-3 shadow-xs">
          <Bar className="w-16" />
          <Bar className="w-10" />
        </div>
        <div className="h-20 w-6 rounded-s-lg border border-e-0 bg-background" />
      </div>
      <div className="flex items-center gap-2">
        <div className="size-2 rounded-full bg-muted-foreground/25" />
        <div className="h-2 w-5 rounded-full bg-primary" />
        <div className="size-2 rounded-full bg-muted-foreground/25" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const page = (useTick(active, 1100) % carouselSlides.length) + 1;
    return (
      <Inert>
        <Carousel aria-label="Photos" loop page={page} className="w-56">
          <CarouselViewport>
            <CarouselContent>
              {carouselSlides.map((slide) => (
                <CarouselItem key={slide.title}>
                  <div className="overflow-hidden rounded-lg border bg-card text-card-foreground shadow-xs">
                    <div className={cn("h-16", slide.tint)} />
                    <p className="px-3 py-2 text-sm font-medium">{slide.title}</p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </CarouselViewport>
          <CarouselIndicatorGroup />
        </Carousel>
      </Inert>
    );
  },
};

// Live: a real bar chart, inert, whose bars grow to the next month's values every tick. Recharts
// animates the change, and skips it with reduced motion.
const chartMonths = [
  [42, 68, 54, 80, 61, 73],
  [58, 49, 76, 64, 85, 70],
  [71, 62, 47, 90, 66, 52],
];

const chartConfig = {
  visitors: { label: "Visitors", color: "var(--chart-2)" },
} satisfies ChartConfig;

const chart: Preview = {
  Sketch: () => (
    <div className="flex h-28 w-56 items-end gap-3 border-b px-2">
      {["h-10", "h-18", "h-14", "h-22", "h-16", "h-20"].map((height) => (
        <div key={height} className={cn("w-5 rounded-t-sm bg-muted-foreground/40", height)} />
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const values = chartMonths[useTick(active, 1200) % chartMonths.length] ?? [];
    return (
      <Inert>
        <ChartContainer config={chartConfig} className="h-28 w-56">
          <BarChart
            data={values.map((visitors) => ({ visitors }))}
            margin={{ top: 0, left: 0, right: 0, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />
            <RechartsBar
              dataKey="visitors"
              fill="var(--color-visitors)"
              radius={[4, 4, 0, 0]}
              maxBarSize={20}
            />
          </BarChart>
        </ChartContainer>
      </Inert>
    );
  },
};

// Live: a real CodeBlock whose code streams in and starts over, highlighted as it arrives.
const codeBlockLines = [
  'import { Button } from "@/ui";',
  "",
  "export function Save() {",
  "  return <Button>Save</Button>;",
  "}",
];

const codeBlock: Preview = {
  Sketch: () => (
    <div className="flex w-56 flex-col gap-3 rounded-lg border bg-background p-4 shadow-xs">
      <Bar className="w-32 bg-muted-foreground/40" />
      <Bar className="w-20" />
      <Bar className="ms-4 w-28" />
      <Bar className="ms-4 w-16 bg-muted-foreground/40" />
      <Bar className="w-6" />
    </div>
  ),
  Live: ({ active }) => {
    const shown = 1 + (useTick(active, 500) % codeBlockLines.length);
    const lines = useHighlightedCode(codeBlockLines.slice(0, shown).join("\n"), "tsx");
    return (
      <Inert>
        <CodeBlock size="sm" className="h-40 w-64">
          <CodeBlockHeader>
            <CodeBlockTitle>save.tsx</CodeBlockTitle>
          </CodeBlockHeader>
          <CodeBlockContent>
            {lines.map((line, index) => (
              <CodeBlockLine key={index}>{line}</CodeBlockLine>
            ))}
          </CodeBlockContent>
        </CodeBlock>
      </Inert>
    );
  },
};

// Live: a real Table of invoices, whose selected row moves down and starts over.
const tableInvoices = [
  ["INV001", "Paid", "$250.00"],
  ["INV002", "Pending", "$150.00"],
  ["INV003", "Unpaid", "$350.00"],
] as const;

const table: Preview = {
  Sketch: () => (
    <div className="flex w-56 flex-col">
      {["w-12", "w-16", "w-10", "w-14"].map((width, index) => (
        <div
          key={width}
          className={cn(
            "flex h-8 items-center gap-4 border-b px-2 last:border-0",
            index === 2 && "bg-muted",
          )}
        >
          <Bar className={cn(width, index === 0 && "bg-muted-foreground/40")} />
          <Bar className={cn("w-8", index === 0 && "bg-muted-foreground/40")} />
          <Bar className={cn("ms-auto w-10", index === 0 && "bg-muted-foreground/40")} />
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const selected = (useTick(active, 900) + 1) % tableInvoices.length;
    return (
      <Inert>
        <Table className="w-60">
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead numeric>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tableInvoices.map(([id, status, amount], index) => (
              <TableRow key={id} data-selected={index === selected || undefined}>
                <TableCell>{id}</TableCell>
                <TableCell>{status}</TableCell>
                <TableCell numeric>{amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Inert>
    );
  },
};

// Live: a real Timeline of an order, whose current event moves down the line and starts over.
const timelineEvents = ["Order placed", "Shipped", "Delivered"] as const;

const timeline: Preview = {
  Sketch: () => (
    <div className="flex flex-col gap-4">
      {["w-20", "w-14", "w-16"].map((width, index) => (
        <div key={width} className="relative flex gap-3">
          <div
            className={cn(
              "mt-0.5 size-3 rounded-full border-2 bg-background",
              index === 0 && "border-primary bg-primary",
              index === 1 && "border-primary",
            )}
          />
          <div className="flex flex-col gap-2 pt-1">
            <Bar className={cn(width, index < 2 && "bg-muted-foreground/40")} />
            <Bar className="w-10" />
          </div>
          {index < 2 && (
            <div
              className={cn(
                "absolute start-1.25 top-5 -bottom-3 w-0.5 bg-border",
                index === 0 && "bg-primary",
              )}
            />
          )}
        </div>
      ))}
    </div>
  ),
  Live: ({ active }) => {
    const current = (useTick(active, 900) + 1) % timelineEvents.length;
    return (
      <Inert>
        <Timeline aria-label="Order status">
          {timelineEvents.map((event, index) => (
            <TimelineItem
              key={event}
              status={index < current ? "complete" : index === current ? "current" : "upcoming"}
            >
              <TimelineMarker />
              <TimelineConnector />
              <TimelineTitle>{event}</TimelineTitle>
            </TimelineItem>
          ))}
        </Timeline>
      </Inert>
    );
  },
};

const progress: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col gap-2">
      <div className="flex items-center justify-between">
        <Bar className="w-20" />
        <Bar className="w-6" />
      </div>
      <div className="h-1.5 w-full rounded-full bg-input">
        <div className="h-1.5 w-3/5 rounded-full bg-primary" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    // Fills in steps of 10 from 20, then starts over.
    const value = 20 + ((useTick(active, 300) * 10) % 90);
    return (
      <Inert>
        <Progress value={value} className="w-48">
          <ProgressLabel>Uploading</ProgressLabel>
          <ProgressValue />
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
      </Inert>
    );
  },
};

const meter: Preview = {
  Sketch: () => (
    <div className="flex w-48 flex-col gap-2">
      <div className="flex items-center justify-between">
        <Bar className="w-16" />
        <Bar className="w-8" />
      </div>
      <div className="h-1.5 w-full rounded-full bg-input">
        <div className="h-1.5 w-4/5 rounded-full bg-destructive/60" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    // Storage climbs from 50% through the warning and critical ranges, then starts over.
    const value = 50 + ((useTick(active, 250) * 4) % 52);
    return (
      <Inert>
        <Meter value={value} low={70} high={90} optimum={0} className="w-48">
          <MeterLabel>Storage</MeterLabel>
          <MeterValue />
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
      </Inert>
    );
  },
};

const spinner: Preview = {
  Sketch: () => (
    <div className="flex flex-col items-center gap-3">
      <div className="size-8 rounded-full border-4 border-muted-foreground/25 border-t-primary" />
      <Bar className="w-16" />
    </div>
  ),
  // The spinner turns by itself, so there's nothing to step through.
  Live: () => (
    <Inert>
      <Spinner className="size-8" />
      <span className="text-sm text-muted-foreground">Loading…</span>
    </Inert>
  ),
};

const waterfallSpans: WaterfallData = [
  {
    value: "checkout",
    label: "checkout",
    start: 0,
    duration: 1000,
    children: [
      { value: "auth", label: "auth", start: 20, duration: 180 },
      { value: "charge", label: "charge", start: 200, duration: 740 },
    ],
  },
];

const waterfallRows = waterfallSpans.flatMap((span) => [span, ...(span.children ?? [])]);

// Live: a real Waterfall, inert, that selects each span of a trace in turn, then closes the trace
// and opens it again.
const waterfall: Preview = {
  Sketch: () => (
    <div className="flex w-56 flex-col gap-3 rounded-lg border bg-background p-3 shadow-xs">
      <div className="flex items-center gap-3">
        <Bar className="w-14" />
        <div className="h-2 w-full rounded-xs bg-muted-foreground/40" />
      </div>
      <div className="flex items-center gap-3 ps-3">
        <Bar className="w-11" />
        <div className="h-2 w-6 rounded-xs bg-muted-foreground/40" />
      </div>
      <div className="flex items-center gap-3 ps-3">
        <Bar className="w-11" />
        <div className="ms-6 h-2 w-10 rounded-xs bg-muted-foreground/40" />
      </div>
      <div className="flex items-center gap-3 ps-3">
        <Bar className="w-11" />
        <div className="ms-16 h-2 w-16 rounded-xs bg-muted-foreground/40" />
      </div>
    </div>
  ),
  Live: ({ active }) => {
    const step = useTick(active, 900) % (waterfallRows.length + 1);
    return (
      <Inert>
        <Waterfall
          aria-label="Checkout trace"
          items={waterfallSpans}
          expanded={step < waterfallRows.length ? ["checkout"] : []}
          value={waterfallRows[step]?.value ?? "checkout"}
          className="w-64"
        >
          <WaterfallHeaderRow>
            <WaterfallColumnHeader className="w-28">Span</WaterfallColumnHeader>
            <WaterfallColumnHeader aria-label="Timeline" className="min-w-0">
              <WaterfallAxis maxTicks={2} />
            </WaterfallColumnHeader>
          </WaterfallHeaderRow>
          {waterfallRows.map((span) => (
            <WaterfallRow key={span.value} value={span.value}>
              <WaterfallRowHeader className="w-28">
                {span.children && <WaterfallIndicator />}
                {span.label}
              </WaterfallRowHeader>
              <WaterfallBar className="min-w-0" />
            </WaterfallRow>
          ))}
        </Waterfall>
      </Inert>
    );
  },
};

export const previews = {
  autocomplete,
  button,
  "button-group": buttonGroup,
  toggle,
  toolbar,
  "date-picker": datePicker,
  "file-input": fileInput,
  "image-cropper": imageCropper,
  input,
  "date-input": dateInput,
  "number-input": numberInput,
  "otp-input": otpInput,
  "password-input": passwordInput,
  textarea,
  "time-input": timeInput,
  "token-input": tokenInput,
  "trigger-menu": triggerMenu,
  calendar,
  checkbox,
  "choice-card": choiceCard,
  "color-picker": colorPicker,
  combobox,
  listbox,
  "radio-group": radioGroup,
  rating,
  "segmented-control": segmentedControl,
  select,
  slider,
  switch: switch_,
  tooltip,
  alert,
  "alert-dialog": alertDialog,
  command,
  drawer,
  "hover-card": hoverCard,
  dialog,
  toast: toastPreview,
  popover,
  menu,
  menubar,
  field,
  label,
  preferences,
  card,
  empty,
  collapsible,
  separator,
  skeleton,
  kbd,
  tabs,
  pagination,
  "navigation-menu": navigationMenu,
  stepper,
  tree,
  accordion,
  "scroll-area": scrollArea,
  resizable,
  avatar,
  badge,
  carousel,
  chart,
  "code-block": codeBlock,
  table,
  timeline,
  waterfall,
  progress,
  meter,
  spinner,
} satisfies Record<string, Preview>;
