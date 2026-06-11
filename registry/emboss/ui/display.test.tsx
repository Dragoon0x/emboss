/**
 * Behavior tests for the server-safe display and navigation set: badge,
 * separator, skeleton, table, avatar, breadcrumb, pagination.
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectNoViolations } from "@/tests/a11y";
import { Avatar, AvatarFallback } from "./avatar";
import { Badge } from "./badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb";
import {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination";
import { Separator } from "./separator";
import { Skeleton } from "./skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

describe("Badge", () => {
  it("renders each variant with its label", async () => {
    const { container } = render(
      <div>
        <Badge>Rev 1.0</Badge>
        <Badge variant="positive">Calibrated</Badge>
        <Badge variant="danger">Clipping</Badge>
        <Badge variant="outline">Spare</Badge>
      </div>,
    );
    expect(screen.getByText("Calibrated")).toHaveAttribute(
      "data-slot",
      "badge",
    );
    await expectNoViolations(container);
  });
});

describe("Separator", () => {
  it("renders a semantic separator with orientation", () => {
    render(<Separator />);
    const separator = screen.getByRole("separator");
    expect(separator).toHaveAttribute("data-slot", "separator");
    expect(separator).toHaveAttribute("aria-orientation", "horizontal");
  });
});

describe("Skeleton", () => {
  it("renders a placeholder pocket", () => {
    const { container } = render(<Skeleton className="h-4 w-32" />);
    expect(container.querySelector('[data-slot="skeleton"]')).not.toBeNull();
  });
});

describe("Table", () => {
  it("renders a semantic table", async () => {
    const { container } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Channel</TableHead>
            <TableHead>Level</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Drum bus</TableCell>
            <TableCell>−6.2 dB</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: "Channel" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Drum bus" })).toBeInTheDocument();
    await expectNoViolations(container);
  });
});

describe("Avatar", () => {
  it("shows engraved initials as fallback", async () => {
    const { container } = render(
      <Avatar>
        <AvatarFallback>OP</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText("OP")).toBeInTheDocument();
    await expectNoViolations(container);
  });
});

describe("Breadcrumb", () => {
  it("marks the current page", async () => {
    const { container } = render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Bench</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Channel 3</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(
      screen.getByRole("navigation", { name: "Breadcrumb" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Channel 3")).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expectNoViolations(container);
  });
});

describe("Pagination", () => {
  it("marks the active page and labels the nav", async () => {
    const { container } = render(
      <Pagination>
        <PaginationContent>
          <PaginationPrevious href="#previous" />
          <PaginationLink href="#1" isActive>
            1
          </PaginationLink>
          <PaginationLink href="#2">2</PaginationLink>
          <PaginationNext href="#next" />
        </PaginationContent>
      </Pagination>,
    );
    expect(
      screen.getByRole("navigation", { name: "Pagination" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "1" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expectNoViolations(container);
  });
});
