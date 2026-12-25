import { Textarea } from "@roop/ui";

export default function TextareaDemo() {
  return (
    <div className="w-full max-w-sm">
      <Textarea aria-label="Message" placeholder="Write a message" />
    </div>
  );
}
