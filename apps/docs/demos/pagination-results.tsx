"use client";

import { Pagination, PaginationList } from "@roop/ui";
import { useState } from "react";

const total = 95;
const pageSize = 20;

export default function PaginationResults() {
  const [page, setPage] = useState(1);
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">
        Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total} orders
      </p>
      <Pagination
        aria-label="Orders"
        total={total}
        pageSize={pageSize}
        page={page}
        onPageChange={setPage}
      >
        <PaginationList className="flex-wrap justify-center" />
      </Pagination>
    </div>
  );
}
