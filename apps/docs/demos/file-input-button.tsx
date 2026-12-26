import { FileInput, FileInputTrigger, FileInputValue } from "@roop/ui";

export default function FileInputButton() {
  return (
    <div className="w-full max-w-xs">
      <FileInput>
        <div className="flex max-w-full items-center gap-3">
          <FileInputTrigger>Upload resume</FileInputTrigger>
          <FileInputValue />
        </div>
      </FileInput>
    </div>
  );
}
