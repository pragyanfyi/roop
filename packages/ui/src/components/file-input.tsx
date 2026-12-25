"use client";

import {
  FileInputDropzone as FileInputDropzonePrimitive,
  FileInputItem as FileInputItemPrimitive,
  FileInputItemRemove as FileInputItemRemovePrimitive,
  type FileInputItemState,
  FileInputList as FileInputListPrimitive,
  FileInput as FileInputPrimitive,
  type FileInputState,
  FileInputTrigger as FileInputTriggerPrimitive,
  formatFileSize,
  relativePath,
} from "@ui-sdk/react/file-input";
import * as React from "react";
import { type ButtonProps, buttonVariants } from "#/components/button";
import { cn } from "#/lib/utils";

// The file input's state, for FileInputValue, and the file an item shows, for the parts inside it.
const StateContext = React.createContext<FileInputState | null>(null);
const FileContext = React.createContext<File | null>(null);

// How the list around an item lays out its files, so the item and the parts inside it fit.
type ListVariant = "list" | "grid" | "inline";
const ListVariantContext = React.createContext<ListVariant>("list");

function useItemFile(part: string) {
  const file = React.useContext(FileContext);
  if (!file) throw new Error(`${part} must be used inside <FileInputItem>.`);
  return file;
}

type FileInputProps = Omit<React.ComponentProps<typeof FileInputPrimitive>, "className"> & {
  className?: string;
};

// Holds the files, and the hidden native input that opens the picker and submits them under
// `name`. Files come from a FileInputTrigger, a FileInputDropzone (drops and pastes) or a
// controller, and run through `accept`, `maxSize`, `minSize`, `maxFiles` and `validate` first;
// the ones that fail go to `onReject` and never join the value. Stacks its parts. Inside a Field,
// its trigger takes the field's label, description, invalid and disabled state.
function FileInput({ className, children, ...props }: FileInputProps) {
  return (
    <FileInputPrimitive
      className={cn("flex w-full min-w-0 flex-col items-start gap-3", className)}
      {...props}
    >
      {(state) => (
        <StateContext.Provider value={state}>
          {typeof children === "function" ? children(state) : children}
        </StateContext.Provider>
      )}
    </FileInputPrimitive>
  );
}

type FileInputTriggerProps = Omit<
  React.ComponentProps<typeof FileInputTriggerPrimitive>,
  "className"
> &
  Pick<ButtonProps, "variant" | "size"> & {
    className?: string;
  };

// Opens the file picker, drawn as an outline Button by default; it takes Button's `variant` and
// `size`. It's how keyboard and screen reader users choose files, so keep one beside every drop
// zone. Inside a Field it's the field's control: the label names it, and it turns destructive while
// the field is invalid. Outside the file input, connect it with `controller`.
function FileInputTrigger({
  className,
  variant = "outline",
  size,
  ...props
}: FileInputTriggerProps) {
  return (
    <FileInputTriggerPrimitive
      className={cn(
        buttonVariants({ variant, size }),
        "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/30",
        className,
      )}
      {...props}
    />
  );
}

type FileInputDropzoneProps = Omit<
  React.ComponentProps<typeof FileInputDropzonePrimitive>,
  "className"
> & {
  className?: string;
  /**
   * `default` is a dashed box with its content centered. `composer` is a solid box like Textarea,
   * for a message field that takes attachments: it holds a borderless Textarea, rings while that
   * has focus, and lines its content up at the start.
   * @defaultValue "default"
   */
  variant?: "default" | "composer";
  /**
   * The padding of a `default` zone.
   * @defaultValue "md"
   */
  size?: "sm" | "md";
};

// Takes dropped files, and files pasted while focus is inside it or in its `pasteTarget`. A dashed
// box that turns to the primary color while dragged files look acceptable, and destructive when
// their type or count is ruled out. It isn't a control itself, so put a FileInputTrigger in it.
//
// With `target="document"` it takes files dropped anywhere on the page instead, and becomes an
// overlay over the whole viewport that fades in only while files are over the window.
function FileInputDropzone({
  className,
  target,
  variant = "default",
  size = "md",
  ...props
}: FileInputDropzoneProps) {
  const page = target === "document";
  return (
    <FileInputDropzonePrimitive
      target={target}
      data-target={page ? "document" : undefined}
      data-variant={page ? undefined : variant}
      className={cn(
        "flex flex-col text-sm text-muted-foreground",
        "transition duration-(--duration-normal) ease-out",
        page
          ? cn(
              "pointer-events-none fixed inset-0 z-50 items-center justify-center gap-3 bg-background/80 p-6 text-center backdrop-blur-sm",
              "invisible opacity-0 data-dragging:visible data-dragging:opacity-100",
            )
          : cn(
              "w-full rounded-xl border border-input",
              "has-[button[aria-invalid=true]]:border-destructive",
              "data-drag-accept:border-primary data-drag-accept:bg-primary/5",
              "data-drag-reject:border-destructive data-drag-reject:bg-destructive/5",
              "data-disabled:cursor-not-allowed data-disabled:opacity-50",
              variant === "composer"
                ? cn(
                    "items-stretch gap-2 p-2",
                    "has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-3 has-[textarea:focus-visible]:ring-ring/50",
                    "[&_textarea]:min-h-9 [&_textarea]:border-0 [&_textarea]:px-1 [&_textarea]:py-1",
                    "[&_textarea]:bg-transparent [&_textarea]:shadow-none [&_textarea]:focus-visible:ring-0",
                  )
                : cn(
                    "items-center justify-center border-dashed text-center",
                    size === "sm" ? "gap-2 px-4 py-4" : "gap-3 px-6 py-8",
                  ),
            ),
        className,
      )}
      {...props}
    />
  );
}

type FileInputDropzoneIconProps = React.ComponentProps<"div">;

// A round tile for the icon at the top of a drop zone, an upload arrow unless you give it one. It
// follows the zone: primary while dragged files look acceptable, destructive when they don't.
function FileInputDropzoneIcon({ className, children, ...props }: FileInputDropzoneIconProps) {
  return (
    <div
      data-slot="file-input-dropzone-icon"
      aria-hidden="true"
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full border bg-background text-muted-foreground shadow-xs",
        "transition duration-(--duration-normal) ease-out",
        "in-data-drag-accept:border-primary in-data-drag-accept:text-primary",
        "in-data-drag-reject:border-destructive in-data-drag-reject:text-destructive",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 15V3m0 0 4.5 4.5M12 3 7.5 7.5M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        </svg>
      )}
    </div>
  );
}

type FileInputValueProps = Omit<React.ComponentProps<"span">, "children"> & {
  /**
   * Shown while there are no files.
   * @defaultValue "No file chosen"
   */
  placeholder?: React.ReactNode;
  /** What to show for the files. By default the name of one file, or the count of several. */
  children?: (files: readonly File[]) => React.ReactNode;
};

// The chosen file's name beside an upload button, like a native file input's, or "3 files". Muted
// while there are none.
function FileInputValue({
  className,
  placeholder = "No file chosen",
  children,
  ...props
}: FileInputValueProps) {
  const state = React.useContext(StateContext);
  if (!state) throw new Error("FileInputValue must be used inside <FileInput>.");
  const files = state.value;
  const empty = files.length === 0;
  return (
    <span
      data-slot="file-input-value"
      data-placeholder={empty ? "" : undefined}
      className={cn(
        "min-w-0 truncate text-sm text-foreground data-placeholder:text-muted-foreground",
        state.disabled && "opacity-50",
        className,
      )}
      {...props}
    >
      {empty
        ? placeholder
        : children
          ? children(files)
          : files.length === 1
            ? relativePath(files[0] as File)
            : `${files.length} files`}
    </span>
  );
}

type FileInputListProps = Omit<React.ComponentProps<typeof FileInputListPrimitive>, "className"> & {
  className?: string;
  /**
   * `list` stacks the files as rows. `grid` lays them out as square tiles, three across, for image
   * previews. `inline` wraps small chips in a row, like a message's attachments.
   * @defaultValue "list"
   */
  variant?: ListVariant;
};

// The files, stacked. Its children render once for each file: a FileInputItem, which shows the
// file's preview, name, size and remove button when you give it no children. It's one tab stop;
// arrow keys, Home and End move between files, and Backspace or Delete removes the focused one.
// The items inside follow its `variant`. It's hidden while there are no files.
function FileInputList({ className, variant = "list", children, ...props }: FileInputListProps) {
  return (
    <ListVariantContext.Provider value={variant}>
      <FileInputListPrimitive
        data-variant={variant}
        className={cn(
          "w-full min-w-0 empty:hidden",
          variant === "grid" && "grid grid-cols-3 gap-2",
          variant === "inline" && "flex flex-row flex-wrap gap-1.5",
          variant === "list" && "flex flex-col gap-2",
          className,
        )}
        {...props}
      >
        {children ?? <FileInputItem />}
      </FileInputListPrimitive>
    </ListVariantContext.Provider>
  );
}

type FileInputItemProps = Omit<React.ComponentProps<typeof FileInputItemPrimitive>, "className"> & {
  className?: string;
};

// One file, as a bordered row, a tile in a `grid` list or a chip in an `inline` one. Without
// children it shows a FileInputItemPreview, the name and size (just the name in a tile) and a
// FileInputItemRemove. The parts inside it read its file.
function FileInputItem({ className, children, ...props }: FileInputItemProps) {
  const variant = React.useContext(ListVariantContext);
  return (
    <FileInputItemPrimitive
      className={cn(
        "relative flex min-w-0 rounded-lg border bg-card text-sm text-card-foreground",
        "outline-none transition duration-(--duration-fast) ease-out",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-disabled:opacity-50",
        variant === "grid" && "flex-col gap-1.5 p-1.5",
        variant === "inline" && "max-w-48 items-center gap-2 p-1.5 pe-1",
        variant === "list" && "items-center gap-3 p-2",
        className,
      )}
      {...props}
    >
      {(state: FileInputItemState) => (
        <FileContext.Provider value={state.file}>
          {typeof children === "function"
            ? children(state)
            : (children ?? (
                <>
                  <FileInputItemPreview />
                  {variant === "grid" ? (
                    <FileInputItemName />
                  ) : (
                    <FileInputItemContent>
                      <FileInputItemName />
                      <FileInputItemSize />
                    </FileInputItemContent>
                  )}
                  <FileInputItemRemove />
                </>
              ))}
        </FileContext.Provider>
      )}
    </FileInputItemPrimitive>
  );
}

type FileInputItemPreviewProps = Omit<React.ComponentProps<"div">, "children">;

// A thumbnail of an image file, or a file icon for anything else. The image is decorative, since
// the item names the file. It's a square tile, as wide as the item in a `grid` list.
function FileInputItemPreview({ className, ...props }: FileInputItemPreviewProps) {
  const file = useItemFile("FileInputItemPreview");
  const variant = React.useContext(ListVariantContext);
  const image = file.type.startsWith("image/");
  const [url, setUrl] = React.useState<string | null>(null);
  React.useEffect(() => {
    if (!image || typeof URL.createObjectURL !== "function") return;
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => {
      URL.revokeObjectURL(next);
      setUrl(null);
    };
  }, [file, image]);
  return (
    <div
      data-slot="file-input-item-preview"
      className={cn(
        "flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-muted-foreground",
        variant === "grid" ? "w-full" : variant === "inline" ? "size-8" : "size-10",
        "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {image && url ? (
        <img src={url} alt="" className="size-full object-cover" />
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 3v4a1 1 0 0 0 1 1h4" />
          <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z" />
        </svg>
      )}
    </div>
  );
}

type FileInputItemContentProps = React.ComponentProps<"div">;

// Stacks a FileInputItemName over its FileInputItemSize, taking the room the row has left.
function FileInputItemContent({ className, ...props }: FileInputItemContentProps) {
  return (
    <div
      data-slot="file-input-item-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  );
}

type FileInputItemNameProps = Omit<React.ComponentProps<"span">, "children">;

// The file's name, cut short with an ellipsis. For a file from a folder, its path inside it.
function FileInputItemName({ className, ...props }: FileInputItemNameProps) {
  const file = useItemFile("FileInputItemName");
  const variant = React.useContext(ListVariantContext);
  return (
    <span
      data-slot="file-input-item-name"
      className={cn(
        "truncate font-medium text-foreground",
        variant !== "list" && "text-xs",
        variant === "grid" && "px-0.5",
        className,
      )}
      {...props}
    >
      {relativePath(file)}
    </span>
  );
}

type FileInputItemSizeProps = Omit<React.ComponentProps<"span">, "children">;

// The file's size for people, like "1.5 kB".
function FileInputItemSize({ className, ...props }: FileInputItemSizeProps) {
  const file = useItemFile("FileInputItemSize");
  return (
    <span
      data-slot="file-input-item-size"
      className={cn("text-xs text-muted-foreground tabular-nums", className)}
      {...props}
    >
      {formatFileSize(file.size)}
    </span>
  );
}

type FileInputItemRemoveProps = Omit<
  React.ComponentProps<typeof FileInputItemRemovePrimitive>,
  "className"
> & {
  className?: string;
};

// A ghost icon Button that removes its item's file, named "Remove <file name>". It's out of the tab
// order, since Backspace or Delete on the item does the same. In a `grid` list it floats over the
// tile's corner.
function FileInputItemRemove({ className, children, ...props }: FileInputItemRemoveProps) {
  const variant = React.useContext(ListVariantContext);
  return (
    <FileInputItemRemovePrimitive
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        "shrink-0 rounded-md text-muted-foreground hover:text-foreground",
        variant === "grid" &&
          "absolute end-2.5 top-2.5 size-7 bg-background/80 shadow-xs backdrop-blur-sm hover:bg-background",
        variant === "inline" && "size-6",
        variant === "list" && "size-8",
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </FileInputItemRemovePrimitive>
  );
}

export type {
  FileInputController,
  FileInputItemState,
  FileInputState,
  FileInputValueChangeDetails,
  FileRejection,
  FileRejectionReason,
} from "@ui-sdk/react/file-input";
export {
  createFileInputController,
  formatFileSize,
  relativePath,
} from "@ui-sdk/react/file-input";
export type {
  FileInputDropzoneIconProps,
  FileInputDropzoneProps,
  FileInputItemContentProps,
  FileInputItemNameProps,
  FileInputItemPreviewProps,
  FileInputItemProps,
  FileInputItemRemoveProps,
  FileInputItemSizeProps,
  FileInputListProps,
  FileInputProps,
  FileInputTriggerProps,
  FileInputValueProps,
};
export {
  FileInput,
  FileInputDropzone,
  FileInputDropzoneIcon,
  FileInputItem,
  FileInputItemContent,
  FileInputItemName,
  FileInputItemPreview,
  FileInputItemRemove,
  FileInputItemSize,
  FileInputList,
  FileInputTrigger,
  FileInputValue,
};
