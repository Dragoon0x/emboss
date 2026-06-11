import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/emboss/ui/accordion";

export default function AccordionHero() {
  return (
    <Accordion defaultValue={["power"]} className="max-w-md">
      <AccordionItem value="power">
        <AccordionTrigger>Does it need external power?</AccordionTrigger>
        <AccordionContent>
          Each channel delivers 48V phantom power, switchable per strip.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="routing">
        <AccordionTrigger>How does routing work?</AccordionTrigger>
        <AccordionContent>
          Buses are assigned post-fader by default; pre-fader is a per-send
          option.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="recall">
        <AccordionTrigger>Can settings be recalled?</AccordionTrigger>
        <AccordionContent>
          Every control writes to one of eight preset slots.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
