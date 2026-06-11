import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/emboss/ui/avatar";

export default function AvatarHero() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="sm">
        <AvatarFallback>OP</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/avatar-placeholder.svg" alt="" />
        <AvatarFallback>EM</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>QA</AvatarFallback>
      </Avatar>
    </div>
  );
}
