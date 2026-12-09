import {
  Button,
  createFileInputController,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FileInput,
  FileInputDropzone,
  FileInputDropzoneIcon,
  FileInputItem,
  FileInputItemContent,
  FileInputItemName,
  FileInputItemSize,
  FileInputList,
  FileInputTrigger,
  FileInputValue,
  type FileRejection,
  formatFileSize,
  Textarea,
} from "@roop/ui";
import { useRef, useState } from "react";

const reasons: Record<string, string> = {
  "file-type": "isn't an accepted type",
  "file-too-large": "is too large",
  "file-too-small": "is empty",
  "too-many-files": "is one file too many",
  duplicate: "is already in the list",
};

// Turns each rejection into a line, like "notes.txt isn't an accepted type."
function Rejections({ rejected }: { rejected: FileRejection[] }) {
  if (rejected.length === 0) return null;
  return (
    <ul aria-live="polite" className="flex flex-col gap-1 text-sm text-destructive">
      {rejected.map(({ file, reasons: why }) => (
        <li key={`${file.name}-${file.size}-${file.lastModified}`}>
          {file.name} {why.map((reason) => reasons[reason] ?? reason).join(" and ")}.
        </li>
      ))}
    </ul>
  );
}

function Hint({ children }: { children: React.ReactNode }) {
  return <p className="text-xs text-muted-foreground">{children}</p>;
}

function AcceptedTypes() {
  const [rejected, setRejected] = useState<FileRejection[]>([]);
  return (
    <FileInput
      multiple
      accept={["image/*", ".pdf"]}
      onReject={setRejected}
      onValueChange={() => setRejected([])}
    >
      <FileInputDropzone>
        <FileInputDropzoneIcon />
        <div className="flex flex-col gap-1">
          <p className="font-medium text-foreground">Drop images or PDFs</p>
          <Hint>Anything else turns the zone red while you drag it.</Hint>
        </div>
        <FileInputTrigger size="sm">Choose files</FileInputTrigger>
      </FileInputDropzone>
      <Rejections rejected={rejected} />
      <FileInputList aria-label="Images and PDFs" />
    </FileInput>
  );
}

function Limits() {
  const [rejected, setRejected] = useState<FileRejection[]>([]);
  return (
    <FileInput
      multiple
      maxFiles={3}
      minSize={1}
      maxSize={1_000_000}
      onReject={setRejected}
      onValueChange={() => setRejected([])}
    >
      <FileInputDropzone>
        <FileInputDropzoneIcon />
        <div className="flex flex-col gap-1">
          <p className="font-medium text-foreground">Up to 3 files</p>
          <Hint>Each up to {formatFileSize(1_000_000)}, and not empty.</Hint>
        </div>
        <FileInputTrigger size="sm">Choose files</FileInputTrigger>
      </FileInputDropzone>
      <Rejections rejected={rejected} />
      <FileInputList aria-label="Limited files" />
    </FileInput>
  );
}

function NoDuplicates() {
  const [files] = useState(createFileInputController);
  const [rejected, setRejected] = useState<FileRejection[]>([]);
  return (
    <FileInput
      multiple
      controller={files}
      validate={(file, { accepted }) =>
        [...files.getValue(), ...accepted].some((other) => other.name === file.name)
          ? "duplicate"
          : null
      }
      onReject={setRejected}
      onValueChange={() => setRejected([])}
    >
      <div className="flex items-center gap-3">
        <FileInputTrigger>Add files</FileInputTrigger>
        <Hint>Choose the same file twice to see it rejected.</Hint>
      </div>
      <Rejections rejected={rejected} />
      <FileInputList aria-label="Unique files" />
    </FileInput>
  );
}

function ImagePreviews() {
  return (
    <FileInput multiple accept="image/*">
      <FileInputDropzone>
        <FileInputDropzoneIcon>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
          </svg>
        </FileInputDropzoneIcon>
        <p className="font-medium text-foreground">Drop photos here</p>
        <FileInputTrigger size="sm">Choose photos</FileInputTrigger>
      </FileInputDropzone>
      <FileInputList aria-label="Photos" variant="grid" />
    </FileInput>
  );
}

function MessageAttachments() {
  const message = useRef<HTMLTextAreaElement>(null);
  const [sent, setSent] = useState<string | null>(null);
  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const files = data.getAll("attachments").filter((entry) => entry instanceof File);
        setSent(
          `Sent “${data.get("message")}” with ${files.filter((file) => file.size > 0).length} attachments.`,
        );
        event.currentTarget.reset();
      }}
    >
      <FileInput multiple name="attachments">
        <FileInputDropzone variant="composer" pasteTarget={() => message.current}>
          <FileInputList aria-label="Attachments" variant="inline" />
          <Textarea
            ref={message}
            name="message"
            aria-label="Message"
            placeholder="Write a message, or paste a screenshot…"
            autoResize
            submitShortcut="enter"
            className="max-h-40"
          />
          <div className="flex items-center justify-between">
            <FileInputTrigger
              variant="ghost"
              size="icon"
              aria-label="Attach files"
              className="size-8"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m16 6-8.4 8.6a2 2 0 0 0 2.8 2.8l8.5-8.6a4 4 0 0 0-5.7-5.6l-8.5 8.6a6 6 0 1 0 8.5 8.4L21 12" />
              </svg>
            </FileInputTrigger>
            <Button type="submit" size="sm">
              Send
            </Button>
          </div>
        </FileInputDropzone>
      </FileInput>
      {sent && <Hint>{sent}</Hint>}
    </form>
  );
}

function PageDrop() {
  return (
    <FileInput multiple>
      <div className="flex items-center gap-3">
        <FileInputTrigger>Upload files</FileInputTrigger>
        <Hint>Or drop files anywhere on this page.</Hint>
      </div>
      <FileInputDropzone target="document">
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-primary bg-card px-12 py-10 shadow-lg">
          <FileInputDropzoneIcon />
          <p className="font-medium text-foreground">Drop to attach</p>
        </div>
      </FileInputDropzone>
      <FileInputList aria-label="Page drops" />
    </FileInput>
  );
}

function Controlled() {
  const [files, setFiles] = useState<File[]>([]);
  const total = files.reduce((sum, file) => sum + file.size, 0);
  return (
    <FileInput multiple value={files} onValueChange={setFiles}>
      <div className="flex items-center gap-3">
        <FileInputTrigger>Add files</FileInputTrigger>
        <Button variant="ghost" disabled={files.length === 0} onClick={() => setFiles([])}>
          Clear
        </Button>
      </div>
      <Hint>
        {files.length} {files.length === 1 ? "file" : "files"}, {formatFileSize(total)} in all.
      </Hint>
      <FileInputList aria-label="Controlled files" />
    </FileInput>
  );
}

function ExternalButton() {
  const [attachments] = useState(createFileInputController);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 rounded-lg border bg-card p-1.5">
        <Button variant="ghost" size="sm" onClick={() => attachments.open()}>
          Choose files
        </Button>
        <FileInputTrigger controller={attachments} variant="ghost" size="sm">
          Connected trigger
        </FileInputTrigger>
        <Button variant="ghost" size="sm" className="ms-auto" onClick={() => attachments.clear()}>
          Clear
        </Button>
      </div>
      <FileInput multiple controller={attachments}>
        <FileInputList aria-label="Toolbar files" />
      </FileInput>
    </div>
  );
}

const coverLetter = new File(["Dear hiring team,"], "cover-letter.txt", { type: "text/plain" });

function FormSubmission() {
  const [submitted, setSubmitted] = useState<string | null>(null);
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const files = new FormData(event.currentTarget)
          .getAll("documents")
          .filter((entry): entry is File => entry instanceof File && entry.size > 0);
        setSubmitted(
          files.length
            ? `Submitted ${files.map((file) => file.name).join(", ")}.`
            : "Submitted no files.",
        );
      }}
      onReset={() => setSubmitted(null)}
    >
      <FileInput name="documents" multiple defaultValue={[coverLetter]}>
        <FileInputTrigger>Add documents</FileInputTrigger>
        <FileInputList aria-label="Documents" />
      </FileInput>
      <div className="flex gap-2">
        <Button type="submit">Submit</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
      </div>
      {submitted && <Hint>{submitted}</Hint>}
    </form>
  );
}

function RequiredField() {
  const [done, setDone] = useState(false);
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setDone(true);
      }}
      onReset={() => setDone(false)}
    >
      <Field>
        <FieldLabel>Proof of address</FieldLabel>
        <FileInput name="proof" required accept={["image/*", ".pdf"]}>
          <FileInputDropzone>
            <FileInputDropzoneIcon />
            <FileInputTrigger size="sm">Choose a file</FileInputTrigger>
          </FileInputDropzone>
          <FileInputList aria-label="Proof of address" />
        </FileInput>
        <FieldDescription>
          A utility bill or bank statement from the last 3 months.
        </FieldDescription>
        <FieldError match="valueMissing">Add a scan to continue.</FieldError>
      </Field>
      <div className="flex gap-2">
        <Button type="submit">Continue</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
      </div>
      {done && <Hint>Thanks, we got it.</Hint>}
    </form>
  );
}

export function FileInputDemo() {
  return (
    <section className="flex max-w-md flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">drop zone and file list</h2>
        <FileInput multiple>
          <FileInputDropzone>
            <FileInputDropzoneIcon />
            <div className="flex flex-col gap-1">
              <p className="font-medium text-foreground">Drag and drop files here</p>
              <Hint>Tab to the list, then use the arrow keys and Delete.</Hint>
            </div>
            <FileInputTrigger size="sm">Browse files</FileInputTrigger>
          </FileInputDropzone>
          <FileInputList aria-label="Files" />
        </FileInput>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">upload button</h2>
        <FileInput name="resume">
          <div className="flex items-center gap-3">
            <FileInputTrigger>Upload resume</FileInputTrigger>
            <FileInputValue />
          </div>
        </FileInput>
        <FileInput accept=".pdf">
          {({ value: [file] }) => (
            <div className="flex items-center gap-3">
              <FileInputTrigger variant="secondary">
                {file ? "Replace PDF" : "Choose a PDF"}
              </FileInputTrigger>
              <FileInputValue placeholder="One PDF, replaced by the next" />
            </div>
          )}
        </FileInput>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">accepted types</h2>
        <AcceptedTypes />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">size and count limits</h2>
        <Limits />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">custom validation</h2>
        <NoDuplicates />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">image previews</h2>
        <ImagePreviews />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">message attachments</h2>
        <MessageAttachments />
        <Hint>Drop or paste files into the message. Enter sends.</Hint>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">page-wide drop</h2>
        <PageDrop />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">folder</h2>
        <FileInput directory>
          <FileInputTrigger>Choose a folder</FileInputTrigger>
          <div className="-m-1 max-h-72 w-full overflow-y-auto p-1 not-has-[[role=listitem]]:hidden">
            <FileInputList aria-label="Folder files">
              <FileInputItem>
                <FileInputItemContent>
                  <FileInputItemName />
                  <FileInputItemSize />
                </FileInputItemContent>
              </FileInputItem>
            </FileInputList>
          </div>
        </FileInput>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">controlled</h2>
        <Controlled />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">opened from a toolbar</h2>
        <ExternalButton />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">in a form</h2>
        <FormSubmission />
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">in a field</h2>
        <RequiredField />
        <Field invalid>
          <FieldLabel>Signed contract</FieldLabel>
          <FileInput accept=".pdf">
            <div className="flex items-center gap-3">
              <FileInputTrigger>Choose a PDF</FileInputTrigger>
              <FileInputValue />
            </div>
          </FileInput>
          <FieldError>Upload the signed copy.</FieldError>
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-muted-foreground">disabled</h2>
        <FileInput multiple disabled defaultValue={[coverLetter]}>
          <FileInputDropzone>
            <FileInputDropzoneIcon />
            <p className="font-medium text-foreground">Uploads are paused</p>
            <FileInputTrigger size="sm">Browse files</FileInputTrigger>
          </FileInputDropzone>
          <FileInputList aria-label="Paused files" />
        </FileInput>
        <Field disabled>
          <FieldLabel>Avatar</FieldLabel>
          <FileInput accept="image/*">
            <div className="flex items-center gap-3">
              <FileInputTrigger>Upload image</FileInputTrigger>
              <FileInputValue />
            </div>
          </FileInput>
          <FieldDescription>Set by your organization.</FieldDescription>
        </Field>
      </div>
    </section>
  );
}
