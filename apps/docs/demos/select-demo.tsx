import { Select, SelectContent, SelectItem, SelectTrigger } from "@roop/ui";

export default function SelectDemo() {
  return (
    <div className="w-full max-w-3xs">
      <Select placeholder="Pick a fruit">
        <SelectTrigger aria-label="Fruit" />
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectItem value="grapes">Grapes</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
