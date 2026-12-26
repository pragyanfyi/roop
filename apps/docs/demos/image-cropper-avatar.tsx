"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  cropImage,
  type ImageCrop,
  ImageCropper,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from "@roop/ui";
import * as React from "react";

const photo = "/images/portrait.svg";

export default function ImageCropperAvatar() {
  const [crop, setCrop] = React.useState<ImageCrop>();
  const [saved, setSaved] = React.useState<string>();

  // Release the last saved image when a new one replaces it.
  React.useEffect(() => {
    if (saved) return () => URL.revokeObjectURL(saved);
  }, [saved]);

  async function save() {
    if (!crop) return;
    const file = await cropImage(photo, crop, { width: 256, shape: "circle", name: "avatar.png" });
    setSaved(URL.createObjectURL(file));
  }

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <ImageCropper
        aria-label="Profile photo"
        mode="frame"
        shape="circle"
        aspectRatio={1}
        maxZoom={4}
        src={photo}
        onCropChange={setCrop}
      >
        <ImageCropperViewport className="h-56">
          <ImageCropperImage alt="Your photo" />
          <ImageCropperSelection />
        </ImageCropperViewport>
        <ImageCropperZoom />
      </ImageCropper>
      <div className="flex items-center gap-3">
        <Avatar size="lg">
          <AvatarImage src={saved} alt="Your avatar" />
          <AvatarFallback>You</AvatarFallback>
        </Avatar>
        <Button disabled={!crop} onClick={save}>
          Save photo
        </Button>
      </div>
    </div>
  );
}
