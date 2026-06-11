import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/emboss/ui/avatar";

export function Example() {
  return (
    <Avatar>
      <AvatarImage src="/operator.jpg" alt="Operator" />
      <AvatarFallback>OP</AvatarFallback>
    </Avatar>
  );
}
