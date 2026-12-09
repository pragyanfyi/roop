import { Input, InputClear, InputGroup } from "@roop/ui";

export default function InputClearDemo() {
  return (
    <div className="w-full max-w-sm">
      <InputGroup>
        <Input type="search" aria-label="Search" placeholder="Search" defaultValue="roop" />
        <InputClear aria-label="Clear search" />
      </InputGroup>
    </div>
  );
}
