import { Skeleton } from "@roop/ui";

export default function SkeletonShapes() {
  return (
    <div aria-hidden="true" className="flex flex-wrap items-center justify-center gap-4">
      <Skeleton className="size-12" />
      <Skeleton shape="circle" className="size-12" />
      <Skeleton className="h-10 w-24" />
      <Skeleton shape="circle" className="h-6 w-16" />
    </div>
  );
}
