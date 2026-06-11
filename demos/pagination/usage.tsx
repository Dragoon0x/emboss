import {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/emboss/ui/pagination";

export function Example() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationPrevious href="#previous" />
        <PaginationLink href="#1" isActive>
          1
        </PaginationLink>
        <PaginationLink href="#2">2</PaginationLink>
        <PaginationNext href="#next" />
      </PaginationContent>
    </Pagination>
  );
}
