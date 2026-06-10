import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/emboss/ui/select";

export default function SelectHero() {
  return (
    <Select defaultValue="48">
      <SelectTrigger aria-label="Sample rate">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="44.1">44.1 kHz</SelectItem>
        <SelectItem value="48">48 kHz</SelectItem>
        <SelectItem value="88.2">88.2 kHz</SelectItem>
        <SelectItem value="96">96 kHz</SelectItem>
      </SelectContent>
    </Select>
  );
}
