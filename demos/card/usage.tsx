import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/emboss/ui/card";

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Output level</CardTitle>
        <CardDescription>Master bus, post-fader.</CardDescription>
      </CardHeader>
      <CardContent>Signal is nominal.</CardContent>
    </Card>
  );
}
