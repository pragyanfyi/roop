import { act, fireEvent, render, screen } from "@testing-library/react";
import { settle } from "@ui-sdk/core/testing";
import * as React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Dialog, DialogContent, DialogTitle } from "./dialog";
import {
  createImageCropperController,
  type ImageCrop,
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandles,
  type ImageCropperHandlesProps,
  ImageCropperImage,
  type ImageCropperProps,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from "./image-cropper";

// jsdom loads no images and lays nothing out, so say how big the image and the viewport are.
beforeEach(() => {
  vi.spyOn(HTMLImageElement.prototype, "naturalWidth", "get").mockReturnValue(400);
  vi.spyOn(HTMLImageElement.prototype, "naturalHeight", "get").mockReturnValue(200);
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(400);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(200);
});
afterEach(() => vi.restoreAllMocks());

function Photo({
  positions,
  ...props
}: Omit<ImageCropperProps, "children"> & Pick<ImageCropperHandlesProps, "positions">) {
  return (
    <ImageCropper aria-label="Photo" src="photo.png" {...props}>
      <ImageCropperViewport>
        <ImageCropperImage alt="A boat" />
        <ImageCropperSelection />
        <ImageCropperHandles positions={positions} />
      </ImageCropperViewport>
      <ImageCropperZoom />
      <ImageCropperRotate />
      <ImageCropperFlip />
      <ImageCropperFlip direction="vertical" />
    </ImageCropper>
  );
}

const cropper = () => screen.getByRole("group", { name: "Photo" });
const image = () => cropper().querySelector("img") as HTMLImageElement;
const selection = () => screen.getByRole("slider", { name: "Crop" });
const handle = (name: string) => screen.getByRole("slider", { name });
const zoom = () => screen.getByRole<HTMLInputElement>("slider", { name: "Zoom" });
const button = (name: string) => screen.getByRole("button", { name });
const text = () => selection().getAttribute("aria-valuetext");

async function load() {
  await act(async () => {
    fireEvent.load(image());
    await settle();
  });
}

describe("ImageCropper", () => {
  it("is busy until its image loads, then starts with a centered crop", async () => {
    const onCropChange = vi.fn();
    render(<Photo onCropChange={onCropChange} />);
    expect(cropper()).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByRole("slider", { name: "Crop" })).not.toBeInTheDocument();
    expect(button("Rotate")).toBeDisabled();
    await load();
    expect(cropper()).not.toHaveAttribute("aria-busy");
    expect(screen.getByRole("img", { name: "A boat" })).toHaveAttribute("src", "photo.png");
    expect(text()).toBe("320 by 160 pixels, at 40, 20");
    expect(onCropChange).toHaveBeenCalledWith(
      { x: 40, y: 20, width: 320, height: 160, rotation: 0, flipX: false, flipY: false },
      expect.objectContaining({ reason: "image-load" }),
    );
  });

  it("shows the alt text and offers no crop when the image fails", async () => {
    render(<Photo />);
    await act(async () => {
      fireEvent.error(image());
      await settle();
    });
    expect(cropper()).toHaveAttribute("data-error");
    expect(image()).toHaveClass("data-error:text-muted-foreground");
    expect(screen.queryByRole("slider", { name: "Crop" })).not.toBeInTheDocument();
    expect(zoom()).toBeDisabled();
  });

  it("moves with the arrow keys and commits each press", async () => {
    const onCropCommit = vi.fn();
    render(<Photo onCropCommit={onCropCommit} />);
    await load();
    onCropCommit.mockClear();
    fireEvent.keyDown(selection(), { key: "ArrowRight" });
    expect(text()).toBe("320 by 160 pixels, at 41, 20");
    fireEvent.keyDown(selection(), { key: "ArrowDown", shiftKey: true });
    expect(text()).toBe("320 by 160 pixels, at 41, 30");
    expect(onCropCommit).toHaveBeenCalledTimes(2);
    expect(onCropCommit).toHaveBeenLastCalledWith(
      expect.objectContaining({ x: 41, y: 30 }),
      expect.objectContaining({ reason: "step-key" }),
    );
  });

  it("resizes from a handle on every edge and corner", async () => {
    render(<Photo />);
    await load();
    expect(cropper().querySelectorAll("[data-slot=image-cropper-handle]")).toHaveLength(8);
    fireEvent.keyDown(handle("Left edge"), { key: "ArrowRight", shiftKey: true });
    expect(text()).toBe("310 by 160 pixels, at 50, 20");
    fireEvent.keyDown(handle("Bottom right corner"), { key: "ArrowUp", shiftKey: true });
    expect(text()).toBe("310 by 150 pixels, at 50, 20");
    expect(handle("Left edge")).toHaveClass("size-6", "pointer-coarse:size-11");
  });

  it("draws only the handles it's asked for, and none in a frame", async () => {
    const { rerender } = render(<Photo positions={["nw", "se"]} />);
    await load();
    expect(screen.getAllByRole("slider", { name: /edge|corner/ })).toHaveLength(2);
    rerender(<Photo positions={["nw", "se"]} mode="frame" />);
    expect(screen.queryAllByRole("slider", { name: /edge|corner/ })).toHaveLength(0);
    expect(selection()).toBeInTheDocument();
  });

  it("zooms with the range input and fills its track to match", async () => {
    render(<Photo maxZoom={5} />);
    await load();
    expect(zoom()).toHaveAttribute("max", "5");
    expect(zoom()).toHaveAttribute("aria-valuetext", "125%");
    fireEvent.input(zoom(), { target: { value: "2" } });
    expect(text()).toBe("200 by 100 pixels, at 100, 50");
    expect(zoom().parentElement?.querySelector("rect")).toHaveAttribute("width", "25%");
  });

  it("turns and flips the image", async () => {
    const onCropChange = vi.fn();
    render(<Photo onCropChange={onCropChange} />);
    await load();
    const last = () => onCropChange.mock.lastCall?.[0];
    fireEvent.click(button("Rotate"));
    expect(last()).toMatchObject({ rotation: 90, width: 160, height: 320 });
    fireEvent.click(button("Flip horizontally"));
    expect(last()).toMatchObject({ flipX: true, flipY: false });
    fireEvent.click(button("Flip vertically"));
    expect(last()).toMatchObject({ flipX: true, flipY: true });
    fireEvent.keyDown(selection(), { key: "R", shiftKey: true });
    expect(last()).toMatchObject({ rotation: 0 });
  });

  it("keeps an aspect ratio and refits when it changes", async () => {
    const { rerender } = render(<Photo aspectRatio={1} />);
    await load();
    expect(text()).toBe("160 by 160 pixels, at 120, 20");
    fireEvent.keyDown(handle("Bottom right corner"), { key: "ArrowLeft", shiftKey: true });
    expect(text()).toMatch(/^150 by 150 pixels/);
    rerender(<Photo aspectRatio={2} />);
    await act(settle);
    expect(text()).toMatch(/^300 by 150 pixels/);
  });

  it("rounds the crop and its grid for a circle", async () => {
    render(<Photo shape="circle" aspectRatio={1} />);
    await load();
    expect(selection()).toHaveAttribute("data-shape", "circle");
    expect(selection()).toHaveClass("data-[shape=circle]:rounded-full");
  });

  it("shows its grid during a drag, or always", async () => {
    render(
      <ImageCropper aria-label="Photo" src="photo.png">
        <ImageCropperViewport>
          <ImageCropperImage alt="A boat" />
          <ImageCropperSelection>
            <ImageCropperGrid data-testid="always" alwaysVisible />
            <ImageCropperGrid data-testid="dragging" />
          </ImageCropperSelection>
        </ImageCropperViewport>
      </ImageCropper>,
    );
    await load();
    expect(screen.getByTestId("always")).not.toHaveClass("opacity-0");
    expect(screen.getByTestId("dragging")).toHaveClass("opacity-0", "data-dragging:opacity-100");
  });

  it("is controlled with crop and onCropChange, and a change can be canceled", async () => {
    function Controlled() {
      const [crop, setCrop] = React.useState<ImageCrop>({ x: 10, y: 10, width: 100, height: 80 });
      return (
        <Photo
          crop={crop}
          onCropChange={(next, details) => {
            if (details.reason === "rotate-press") details.cancel();
            else setCrop(next);
          }}
        />
      );
    }
    render(<Controlled />);
    await load();
    expect(text()).toBe("100 by 80 pixels, at 10, 10");
    fireEvent.click(button("Rotate"));
    expect(text()).toBe("100 by 80 pixels, at 10, 10");
    fireEvent.keyDown(selection(), { key: "ArrowLeft" });
    expect(text()).toBe("100 by 80 pixels, at 9, 10");
  });

  it("starts from defaultCrop and moves from outside through a controller", async () => {
    const controller = createImageCropperController();
    render(<Photo controller={controller} defaultCrop={{ x: 0, y: 0, width: 200, height: 100 }} />);
    await load();
    expect(text()).toBe("200 by 100 pixels, at 0, 0");
    act(() => {
      controller.setCrop({ x: 390, y: 0, width: 100, height: 100 });
    });
    expect(controller.getCrop()).toMatchObject({ x: 300, y: 0, width: 100, height: 100 });
    act(() => {
      controller.rotate(-1);
    });
    expect(controller.getCrop()?.rotation).toBe(270);
    act(() => controller.focus());
    expect(selection()).toHaveFocus();
  });

  it("stops every change while disabled", async () => {
    render(<Photo disabled />);
    await load();
    expect(selection()).toHaveAttribute("aria-disabled", "true");
    expect(selection()).not.toHaveAttribute("tabindex");
    expect(zoom()).toBeDisabled();
    expect(button("Rotate")).toBeDisabled();
    expect(button("Flip vertically")).toBeDisabled();
    fireEvent.keyDown(selection(), { key: "ArrowRight" });
    expect(text()).toBe("320 by 160 pixels, at 40, 20");
  });

  // Guards the workaround in ImageCropperViewport for https://github.com/vercel-labs/ui/issues/2451.
  // Keep this test when the workaround goes, to prove ui-sdk's own fix.
  it.each(["frame", "box"] as const)(
    "cancels a %s drag on Escape without closing the Dialog around it",
    async (mode) => {
      const onOpenChange = vi.fn();
      render(
        <Dialog defaultOpen onOpenChange={onOpenChange}>
          <DialogContent>
            <DialogTitle>Edit photo</DialogTitle>
            <Photo mode={mode} defaultCrop={{ x: 100, y: 50, width: 200, height: 100 }} />
          </DialogContent>
        </Dialog>,
      );
      await load();
      const start = text();
      const mouse = { pointerId: 1, pointerType: "mouse", isPrimary: true, button: 0, buttons: 1 };
      await act(async () => {
        fireEvent.pointerDown(selection(), { ...mouse, clientX: 200, clientY: 100 });
        fireEvent.pointerMove(selection(), { ...mouse, clientX: 230, clientY: 100 });
        await settle();
      });
      expect(text()).not.toBe(start);

      fireEvent.keyDown(selection(), { key: "Escape" });
      await act(settle);
      expect(onOpenChange).not.toHaveBeenCalled();
      expect(text()).toBe(start);

      // With no drag to cancel, Escape closes the Dialog as usual.
      fireEvent.keyDown(selection(), { key: "Escape" });
      await act(settle);
      expect(onOpenChange).toHaveBeenCalledWith(
        false,
        expect.objectContaining({ reason: "escape-key" }),
      );
    },
  );

  it("passes its ref to the viewport", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <ImageCropper aria-label="Photo" src="photo.png">
        <ImageCropperViewport ref={ref} data-testid="viewport" />
      </ImageCropper>,
    );
    expect(ref.current).toBe(screen.getByTestId("viewport"));
  });

  it("takes Button's variant and size, and its own labels", async () => {
    render(
      <ImageCropper aria-label="Photo" src="photo.png">
        <ImageCropperRotate variant="ghost" size="sm">
          Turn
        </ImageCropperRotate>
        <ImageCropperFlip aria-label="Spiegeln" />
      </ImageCropper>,
    );
    expect(button("Turn")).toHaveClass("h-8", "bg-transparent");
    expect(button("Spiegeln")).toHaveClass("size-10", "border-input");
  });
});
