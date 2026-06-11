import { Badge } from "@/registry/emboss/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/emboss/ui/table";

const channels = [
  { name: "Drum bus", level: "−6.2 dB", status: "Calibrated" },
  { name: "Bass DI", level: "−8.4 dB", status: "Calibrated" },
  { name: "Vox lead", level: "−2.1 dB", status: "Clipping" },
] as const;

export default function TableHero() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Channel</TableHead>
          <TableHead className="text-right">Level</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {channels.map((channel) => (
          <TableRow key={channel.name}>
            <TableCell className="font-medium">{channel.name}</TableCell>
            <TableCell className="text-right font-mono tabular-nums">
              {channel.level}
            </TableCell>
            <TableCell>
              <Badge
                variant={channel.status === "Clipping" ? "danger" : "positive"}
              >
                {channel.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
