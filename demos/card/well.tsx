import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/emboss/ui/card";

export default function CardWell() {
  return (
    <Card variant="well" className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="font-mono text-3xl tabular-nums">
          −6.2 dB
        </CardTitle>
        <CardDescription>Master bus, post-fader peak.</CardDescription>
      </CardHeader>
      <CardContent className="font-mono text-sm text-ink-muted tabular-nums">
        L −6.2 · R −6.8
      </CardContent>
    </Card>
  );
}
