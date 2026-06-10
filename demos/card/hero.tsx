import { Button } from "@/registry/emboss/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/emboss/ui/card";
import { Input } from "@/registry/emboss/ui/input";

export default function CardHero() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Calibration</CardTitle>
        <CardDescription>
          Name this preset before writing it to memory.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Input aria-label="Preset name" placeholder="Preset name" />
      </CardContent>
      <CardFooter className="justify-end">
        <Button variant="ghost">Discard</Button>
        <Button variant="accent">Write</Button>
      </CardFooter>
    </Card>
  );
}
