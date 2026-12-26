import { Skeleton } from "@roop/ui";

export default function SkeletonDemo() {
  return (
    <div aria-hidden="true" className="flex items-center gap-4">
      <Skeleton shape="circle" className="size-10 shrink-0" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-36" />
      </div>
    </div>
  );
}
