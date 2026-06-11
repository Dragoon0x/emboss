import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/emboss/ui/accordion";

const FAQ_ENTRIES = [
  {
    value: "neumorphism",
    question: "Is this neumorphism?",
    answer:
      "No. That style buried contrast to look soft; Emboss uses depth to communicate state, not decoration. Edges stay crisp, every recipe keeps a machined 1px line, contrast is enforced by automated WCAG checks in both schemes, and every depth cue is mirrored by color, a glyph, or text.",
  },
  {
    value: "npm",
    question: "Do I install an npm package?",
    answer:
      "No. Components are distributed through a code registry: one command copies the actual TypeScript source into your project. You own the files, updates are opt-in and diffable, and there is no runtime dependency on this site.",
  },
  {
    value: "compat",
    question: "Will it work in my existing app?",
    answer:
      "If you run React 19 and Tailwind CSS v4, yes. Components follow standard composition conventions — variant props, a cn utility, accessibility primitives underneath — and coexist with components you already have. The design tokens arrive automatically with the first component you add.",
  },
  {
    value: "depth-off",
    question: "Can I turn the depth down — or off?",
    answer:
      "One variable: set --depth to 0.5 for subtle relief or 0 for flat. Light direction is two more variables, --light-x and --light-y. The customizer above writes all of them for you, and nothing loses meaning when flattened.",
  },
  {
    value: "light",
    question: "How does the moving light actually work?",
    answer:
      "Every shadow in the system is a calc() of the light vector on :root. Dragging the bulb writes two numbers; CSS recomputes every bevel, well, and penumbra on the page. No canvas, no JavaScript in the components themselves.",
  },
  {
    value: "license",
    question: "What does it cost? What's the license?",
    answer:
      "Free and MIT licensed, commercial use included. The registry is static JSON served from this site, and every component's full source is on its docs page.",
  },
] as const;

/** Honest answers, rendered with the library's own accordion. */
export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="faq-heading"
          className="text-3xl font-semibold tracking-tight text-ink"
        >
          Fair questions.
        </h2>
      </div>
      <Accordion className="mx-auto mt-10 max-w-2xl">
        {FAQ_ENTRIES.map((entry) => (
          <AccordionItem key={entry.value} value={entry.value}>
            <AccordionTrigger>{entry.question}</AccordionTrigger>
            <AccordionContent>{entry.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
