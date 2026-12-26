import { Pagination, PaginationList } from "@roop/ui";

export default function PaginationSiblings() {
  return (
    <div className="flex w-full flex-col gap-6">
      <Pagination aria-label="Two siblings" pageCount={30} defaultPage={15} siblings={2}>
        <PaginationList className="flex-wrap justify-center" />
      </Pagination>
      <Pagination aria-label="Two boundaries" pageCount={30} defaultPage={15} boundaries={2}>
        <PaginationList className="flex-wrap justify-center" />
      </Pagination>
    </div>
  );
}
