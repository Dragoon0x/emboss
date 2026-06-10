import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/emboss/ui/select";

export function Example() {
  return (
    <Select defaultValue="48">
      <SelectTrigger aria-label="Sample rate">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="44.1">44.1 kHz</SelectItem>
        <SelectItem value="48">48 kHz</SelectItem>
      </SelectContent>
    </Select>
  );
}
