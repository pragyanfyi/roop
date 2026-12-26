import { FileInput, FileInputList, FileInputTrigger } from "@roop/ui";

export default function FileInputGrid() {
  return (
    <div className="w-full max-w-xs">
      <FileInput multiple accept="image/*">
        <FileInputTrigger>Add photos</FileInputTrigger>
        <FileInputList variant="grid" aria-label="Photos" />
      </FileInput>
    </div>
  );
}
