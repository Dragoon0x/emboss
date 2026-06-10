import { Button } from "@/registry/emboss/ui/button";

export default function ButtonAsLink() {
  return <Button render={<a href="/docs">Read the docs</a>} />;
}
