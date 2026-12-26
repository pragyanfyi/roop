import {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperHandles,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from "@roop/ui";

export default function ImageCropperDemo() {
  return (
    <ImageCropper aria-label="Cover image" src="/images/landscape.svg" className="max-w-md">
      <ImageCropperViewport className="h-56">
        <ImageCropperImage alt="Hills under a low sun" />
        <ImageCropperSelection />
        <ImageCropperHandles />
      </ImageCropperViewport>
      <div className="flex items-center gap-2">
        <ImageCropperZoom className="me-2" />
        <ImageCropperRotate />
        <ImageCropperFlip />
      </div>
    </ImageCropper>
  );
}
