import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/emboss/ui/accordion";

export function Example() {
  return (
    <Accordion>
      <AccordionItem value="power">
        <AccordionTrigger>Power</AccordionTrigger>
        <AccordionContent>48V phantom power per channel.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
