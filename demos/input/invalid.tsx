import { Input } from "@/registry/emboss/ui/input";

export default function InputInvalid() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-1.5">
      <Input
        aria-label="Serial number"
        aria-invalid
        aria-describedby="serial-error"
        defaultValue="EM-1?0"
      />
      <p id="serial-error" className="text-sm text-danger">
        Serial numbers contain only letters, digits, and dashes.
      </p>
    </div>
  );
}
