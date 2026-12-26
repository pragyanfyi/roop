import {
  ImageCropper,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperViewport,
} from "@roop/ui";

export default function ImageCropperLimits() {
  return (
    <ImageCropper
      aria-label="Header image"
      src="/images/landscape.svg"
      minWidth={320}
      minHeight={240}
      className="max-w-md"
    >
      <ImageCropperViewport className="aspect-(--image-cropper-aspect-ratio) h-auto">
        <ImageCropperImage alt="Hills under a low sun" />
        <ImageCropperSelection />
        <ImageCropperHandle position="w" />
        <ImageCropperHandle position="e" />
      </ImageCropperViewport>
    </ImageCropper>
  );
}
