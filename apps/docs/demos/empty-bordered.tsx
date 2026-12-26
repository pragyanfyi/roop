import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@roop/ui";
import { CloudUploadIcon } from "lucide-react";

export default function EmptyBordered() {
  return (
    <Empty bordered>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CloudUploadIcon />
        </EmptyMedia>
        <EmptyTitle>No files</EmptyTitle>
        <EmptyDescription>Upload files to open them from any device.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          Upload files
        </Button>
      </EmptyContent>
    </Empty>
  );
}
