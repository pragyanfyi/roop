import {
  FileInput,
  FileInputDropzone,
  FileInputDropzoneIcon,
  FileInputList,
  FileInputTrigger,
} from "@roop/ui";

export default function FileInputDemo() {
  return (
    <div className="w-full max-w-sm">
      <FileInput multiple>
        <FileInputDropzone>
          <FileInputDropzoneIcon />
          <p>Drop files here, or choose them</p>
          <FileInputTrigger size="sm">Choose files</FileInputTrigger>
        </FileInputDropzone>
        <FileInputList aria-label="Files" />
      </FileInput>
    </div>
  );
}
