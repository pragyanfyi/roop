import { Input, InputGroup } from "@roop/ui";

export default function InputGroupDemo() {
  return (
    <div className="w-full max-w-sm">
      <InputGroup>
        <span>https://</span>
        <Input aria-label="Website" placeholder="example.com" />
      </InputGroup>
    </div>
  );
}
