import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  createImageCropperController,
  cropImage,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  FileInput,
  FileInputTrigger,
  type ImageCrop,
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperHandles,
  ImageCropperImage,
  type ImageCropperProps,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
  SegmentedControl,
  SegmentedControlItem,
  Slider,
} from "@roop/ui";
import { type ReactNode, useEffect, useState } from "react";
import { contrast, landscape, portrait } from "../sample-images";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      {children}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

const corners = ["nw", "ne", "se", "sw"] as const;

const describe = ({ x, y, width, height, rotation = 0, flipX, flipY }: ImageCrop) =>
  [
    `${width} × ${height} at ${x}, ${y}`,
    rotation && `turned ${rotation}°`,
    flipX && "flipped horizontally",
    flipY && "flipped vertically",
  ]
    .filter(Boolean)
    .join(", ");

// An object URL for a file, released when the file changes or the component goes away.
function useObjectUrl(file: File | null) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    if (!file) return setUrl(undefined);
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);
  return url;
}

function Controls() {
  return (
    <div className="flex items-center gap-2">
      <ImageCropperZoom className="me-2" />
      <ImageCropperRotate />
      <ImageCropperFlip />
      <ImageCropperFlip direction="vertical" />
    </div>
  );
}

function Editor({
  alt,
  children,
  handles = corners,
  ...props
}: Omit<ImageCropperProps, "children"> & {
  alt: string;
  children?: ReactNode;
  handles?: readonly ("n" | "e" | "s" | "w" | "ne" | "nw" | "se" | "sw")[];
}) {
  return (
    <ImageCropper className="max-w-xl" {...props}>
      <ImageCropperViewport>
        <ImageCropperImage alt={alt} />
        <ImageCropperSelection />
        <ImageCropperHandles positions={handles} />
      </ImageCropperViewport>
      {children}
    </ImageCropper>
  );
}

function Default() {
  const [log, setLog] = useState("Drag the crop, or a handle.");
  return (
    <ImageCropper
      aria-label="Landscape"
      src={landscape}
      onCropCommit={(crop, details) => {
        if (details.reason !== "image-load") setLog(`${describe(crop)} (${details.reason})`);
      }}
      className="max-w-xl"
    >
      <ImageCropperViewport>
        <ImageCropperImage alt="Hills under a low sun" />
        <ImageCropperSelection />
        <ImageCropperHandles />
      </ImageCropperViewport>
      <Controls />
      <Note>{log}</Note>
    </ImageCropper>
  );
}

const ratios: Record<string, number | undefined> = {
  Free: undefined,
  "1:1": 1,
  "4:3": 4 / 3,
  "16:9": 16 / 9,
};

function AspectRatios() {
  const [ratio, setRatio] = useState<string>("1:1");
  return (
    <Editor
      aria-label="Landscape at a ratio"
      alt="Hills under a low sun"
      src={landscape}
      aspectRatio={ratios[ratio]}
    >
      <SegmentedControl
        aria-label="Aspect ratio"
        value={ratio}
        onValueChange={(next) => next && setRatio(next)}
      >
        {Object.keys(ratios).map((name) => (
          <SegmentedControlItem key={name} value={name}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </Editor>
  );
}

// A round crop in a dialog, zoomed with roop's Slider through a controller, and saved as a file.
function AvatarEditor() {
  const [picked, setPicked] = useState<File | null>(null);
  const [saved, setSaved] = useState<File | null>(null);
  const [open, setOpen] = useState(false);
  const [crop, setCrop] = useState<ImageCrop>();
  const [cropper] = useState(createImageCropperController);
  const pickedUrl = useObjectUrl(picked);
  const savedUrl = useObjectUrl(saved);
  const src = pickedUrl ?? portrait;

  const save = async () => {
    if (!crop) return;
    setSaved(
      await cropImage(picked ?? src, crop, { width: 256, shape: "circle", name: "avatar.png" }),
    );
    setOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar className="size-20">
        <AvatarImage src={savedUrl} alt="Your avatar" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setOpen(true)}>Edit photo</Button>
          <FileInput
            accept="image/*"
            className="w-auto"
            onValueChange={([file]) => {
              if (!file) return;
              setPicked(file);
              setCrop(undefined);
              setOpen(true);
            }}
          >
            <FileInputTrigger>Choose your own</FileInputTrigger>
          </FileInput>
        </div>
        <Note>
          {saved
            ? `Saved ${saved.name}, ${Math.ceil(saved.size / 1024)} KB`
            : "Saves a 256px round PNG."}
        </Note>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit photo</DialogTitle>
            <DialogDescription>
              Drag to move the photo. Scroll, pinch or use the slider to zoom.
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            <ImageCropper
              aria-label="Avatar"
              mode="frame"
              shape="circle"
              aspectRatio={1}
              maxZoom={5}
              src={src}
              defaultCrop={crop}
              onCropChange={setCrop}
              controller={cropper}
            >
              {({ zoom, loading }) => (
                <>
                  <ImageCropperViewport>
                    <ImageCropperImage alt="Your photo" />
                    <ImageCropperSelection />
                  </ImageCropperViewport>
                  <div className="flex items-center gap-4">
                    <Slider
                      thumbLabels={["Zoom"]}
                      min={1}
                      max={5}
                      step={0.01}
                      value={zoom}
                      disabled={loading}
                      onValueChange={(next) => cropper.setZoom(next)}
                    />
                    <ImageCropperRotate />
                  </div>
                </>
              )}
            </ImageCropper>
          </DialogBody>
          <DialogFooter>
            <DialogClose>Cancel</DialogClose>
            <Button onClick={save}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

const start: ImageCrop = { x: 480, y: 60, width: 360, height: 300 };

function Controlled() {
  const [crop, setCrop] = useState<ImageCrop>(start);
  const [cropper] = useState(createImageCropperController);
  return (
    <Editor
      aria-label="Controlled landscape"
      alt="Hills under a low sun"
      src={landscape}
      crop={crop}
      onCropChange={setCrop}
      controller={cropper}
    >
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => cropper.rotate(-1)}>
          Turn left
        </Button>
        <Button variant="outline" size="sm" onClick={() => cropper.setZoom(2)}>
          Zoom to 200%
        </Button>
        <Button variant="outline" size="sm" onClick={() => cropper.focus()}>
          Focus the crop
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setCrop(start)}>
          Reset
        </Button>
      </div>
      <Note>{describe(crop)}</Note>
    </Editor>
  );
}

function Export() {
  const [crop, setCrop] = useState<ImageCrop>();
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>();
  const url = useObjectUrl(file);
  const run = async () => {
    if (!crop) return;
    try {
      setFile(await cropImage(landscape, crop, { width: 480, type: "image/webp", name: "crop" }));
      setError(undefined);
    } catch {
      setError("The image couldn't be cropped.");
    }
  };
  return (
    <Editor
      aria-label="Landscape to export"
      alt="Hills under a low sun"
      src={landscape}
      onCropChange={setCrop}
    >
      <Controls />
      <Button className="self-start" disabled={!crop} onClick={run}>
        Crop image
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
      {file && url && (
        <figure className="flex flex-col gap-2">
          <img src={url} alt="The cropped result" className="max-h-60 self-start rounded-md" />
          <figcaption className="text-sm text-muted-foreground">
            {file.type}, {Math.ceil(file.size / 1024)} KB
          </figcaption>
        </figure>
      )}
    </Editor>
  );
}

export function ImageCropperDemo() {
  return (
    <section className="flex flex-col gap-8">
      <Section title="default">
        <Note>
          Drag the crop to move it and its handles to resize it. Hold Shift to keep its ratio.
          Focused, arrow keys move it, plus and minus zoom, and R turns the image.
        </Note>
        <Default />
      </Section>

      <Section title="aspect ratios">
        <Note>Changing the ratio fits the crop to it. Free takes any shape.</Note>
        <AspectRatios />
      </Section>

      <Section title="avatar, in a dialog">
        <Note>
          The frame stays still and the photo moves under it. The zoom here is roop&apos;s Slider,
          through a controller.
        </Note>
        <AvatarEditor />
      </Section>

      <Section title="round crop">
        <Editor
          aria-label="Round portrait"
          alt="A person in a blue top"
          src={portrait}
          shape="circle"
          aspectRatio={1}
        >
          <Controls />
        </Editor>
      </Section>

      <Section title="export">
        <Note>cropImage cuts the crop out and returns a file, here a WebP 480px wide.</Note>
        <Export />
      </Section>

      <Section title="controlled, with a controller">
        <Controlled />
      </Section>

      <Section title="over white and black, with the grid always showing">
        <ImageCropper aria-label="Contrast" src={contrast} className="max-w-xl">
          <ImageCropperViewport>
            <ImageCropperImage alt="Half white, half black" />
            <ImageCropperSelection>
              <ImageCropperGrid alwaysVisible />
            </ImageCropperSelection>
            <ImageCropperHandles />
          </ImageCropperViewport>
        </ImageCropper>
      </Section>

      <Section title="sized to the image, with limits">
        <Note>
          The area follows the image&apos;s shape. The crop stays at least 200 pixels wide and tall,
          and only its sides move.
        </Note>
        <ImageCropper
          aria-label="Limited landscape"
          src={landscape}
          minWidth={200}
          minHeight={200}
          className="max-w-xl"
        >
          <ImageCropperViewport className="aspect-(--image-cropper-aspect-ratio) h-auto">
            <ImageCropperImage alt="Hills under a low sun" />
            <ImageCropperSelection />
            <ImageCropperHandle position="w" />
            <ImageCropperHandle position="e" />
          </ImageCropperViewport>
        </ImageCropper>
      </Section>

      <Section title="disabled">
        <Editor
          aria-label="Disabled landscape"
          alt="Hills under a low sun"
          src={landscape}
          disabled
        >
          <Controls />
        </Editor>
      </Section>

      <Section title="failed to load">
        <Editor
          aria-label="Missing image"
          alt="This photo couldn't be loaded"
          src="data:image/png;base64,broken"
        >
          <Controls />
        </Editor>
      </Section>
    </section>
  );
}
