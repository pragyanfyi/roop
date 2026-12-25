import { Checkbox, CheckboxGroup, Label } from "@roop/ui";

const folders = ["Desktop", "Documents", "Photos"];

export default function CheckboxSelectAll() {
  return (
    <CheckboxGroup aria-label="Folders to sync" allValues={folders} defaultValue={["Photos"]}>
      <Label>
        <Checkbox parent />
        All folders
      </Label>
      {folders.map((folder) => (
        <Label key={folder} className="ms-6">
          <Checkbox value={folder} />
          {folder}
        </Label>
      ))}
    </CheckboxGroup>
  );
}
