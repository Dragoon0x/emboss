import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/emboss/ui/tabs";

export default function TabsHero() {
  return (
    <Tabs defaultValue="signal" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="signal">Signal</TabsTrigger>
        <TabsTrigger value="routing">Routing</TabsTrigger>
        <TabsTrigger value="meta">Meta</TabsTrigger>
      </TabsList>
      <TabsContent value="signal" className="text-sm text-ink-muted">
        Input gain, phase, and high-pass filtering.
      </TabsContent>
      <TabsContent value="routing" className="text-sm text-ink-muted">
        Bus assignments and sends.
      </TabsContent>
      <TabsContent value="meta" className="text-sm text-ink-muted">
        Channel name, color, and notes.
      </TabsContent>
    </Tabs>
  );
}
