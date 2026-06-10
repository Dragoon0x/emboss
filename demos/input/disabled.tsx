import { Input } from "@/registry/emboss/ui/input";

export default function InputDisabled() {
  return (
    <div className="w-full max-w-64">
      <Input aria-label="Serial number" disabled defaultValue="EM-100" />
    </div>
  );
}
