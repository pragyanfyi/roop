"use client";

import {
  Pagination,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from "@roop/ui";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

export default function PaginationIcons() {
  return (
    <Pagination aria-label="Pagination" pageCount={20} defaultPage={10} siblings={0}>
      <PaginationList className="flex-wrap justify-center">
        {({ items }) => (
          <>
            <PaginationItem>
              <PaginationFirst />
            </PaginationItem>
            <PaginationItem>
              <PaginationPrevious size="icon" aria-label="Previous page">
                <ChevronLeftIcon className="rtl:-scale-x-100" />
              </PaginationPrevious>
            </PaginationItem>
            {items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === "number" ? <PaginationLink page={item} /> : <PaginationEllipsis />}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext size="icon" aria-label="Next page">
                <ChevronRightIcon className="rtl:-scale-x-100" />
              </PaginationNext>
            </PaginationItem>
            <PaginationItem>
              <PaginationLast />
            </PaginationItem>
          </>
        )}
      </PaginationList>
    </Pagination>
  );
}
