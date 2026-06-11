import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/emboss/ui/table";

export function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Channel</TableHead>
          <TableHead className="text-right">Level</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Drum bus</TableCell>
          <TableCell className="text-right font-mono tabular-nums">
            −6.2 dB
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
