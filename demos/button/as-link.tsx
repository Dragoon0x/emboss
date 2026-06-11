import { buttonVariants } from "@/registry/emboss/ui/button";

export default function ButtonAsLink() {
  return (
    <a href="/docs" className={buttonVariants({ variant: "accent" })}>
      Read the docs
    </a>
  );
}
