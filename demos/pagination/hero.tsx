import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/emboss/ui/pagination";

export default function PaginationHero() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationPrevious href="#page-1" />
        <PaginationLink href="#page-1">1</PaginationLink>
        <PaginationLink href="#page-2" isActive>
          2
        </PaginationLink>
        <PaginationLink href="#page-3">3</PaginationLink>
        <PaginationEllipsis />
        <PaginationLink href="#page-8">8</PaginationLink>
        <PaginationNext href="#page-3" />
      </PaginationContent>
    </Pagination>
  );
}
