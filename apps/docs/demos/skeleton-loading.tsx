"use client";

import { Avatar, AvatarFallback, Button, Skeleton } from "@roop/ui";
import { useState } from "react";

export default function SkeletonLoading() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <Button variant="outline" onClick={() => setLoaded(!loaded)}>
        {loaded ? "Show skeleton" : "Show content"}
      </Button>
      <section aria-label="Profile" aria-busy={!loaded} className="flex w-full items-center gap-4">
        {loaded ? (
          <>
            <Avatar size="lg">
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-1 flex-col text-sm">
              <span className="truncate font-medium">Ada Lovelace</span>
              <span className="truncate text-muted-foreground">ada@example.com</span>
            </div>
          </>
        ) : (
          <div aria-hidden="true" className="contents">
            <Skeleton shape="circle" className="size-10 shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col">
              <Skeleton className="my-0.5 h-4 w-24" />
              <Skeleton className="my-0.5 h-4 w-32" />
            </div>
          </div>
        )}
      </section>
      <p role="status" className="sr-only">
        {loaded ? "Profile loaded" : "Loading profile"}
      </p>
    </div>
  );
}
