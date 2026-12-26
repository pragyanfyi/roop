import { Pagination, PaginationList } from "@roop/ui";

export default function PaginationDemo() {
  return (
    <Pagination aria-label="Pagination" pageCount={10} defaultPage={4}>
      <PaginationList className="flex-wrap justify-center" />
    </Pagination>
  );
}
