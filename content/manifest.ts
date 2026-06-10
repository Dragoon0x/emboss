import type { Category, ComponentEntry, DocPage } from "./types";

export const categories: Category[] = [
  {
    id: "actions",
    label: "Actions",
    blurb: "Things you press. Momentary physics, machined returns.",
    order: 1,
  },
  {
    id: "forms",
    label: "Forms",
    blurb: "Wells that receive input and controls that latch.",
    order: 2,
  },
  {
    id: "hardware",
    label: "Hardware",
    blurb: "Knobs, steppers, and meters from the instrument panel.",
    order: 3,
  },
  {
    id: "display",
    label: "Display",
    blurb: "Surfaces, readouts, and engraved structure.",
    order: 4,
  },
  {
    id: "navigation",
    label: "Navigation",
    blurb: "Sliding carriages and latched positions.",
    order: 5,
  },
  {
    id: "overlay",
    label: "Overlay",
    blurb: "Panels that float above the work surface.",
    order: 6,
  },
  {
    id: "ai",
    label: "AI",
    blurb: "Streaming-native primitives with the same physics.",
    order: 7,
  },
];

export const docsPages: DocPage[] = [
  {
    slug: "",
    title: "Introduction",
    description:
      "What Emboss is, the thesis behind it, and what ships in the box.",
  },
  {
    slug: "installation",
    title: "Installation",
    description:
      "Point your project at the registry, add components, or copy the source by hand.",
  },
  {
    slug: "theming",
    title: "Theming",
    description:
      "Five variables theme the entire system: light direction, depth, accent hue, and radius.",
  },
  {
    slug: "depth",
    title: "Depth & Light",
    description:
      "The elevation scale, the state-to-depth grammar, and how one light casts every shadow.",
  },
  {
    slug: "motion",
    title: "Motion",
    description:
      "Five springs drive everything; CSS and JS share one physical model.",
  },
  {
    slug: "accessibility",
    title: "Accessibility",
    description:
      "Contrast enforced by test, depth as a reinforcing channel, and full keyboard maps.",
  },
];

export const components: ComponentEntry[] = [
  {
    slug: "button",
    title: "Button",
    description:
      "A momentary push button that rests embossed, depresses to flush while held, and springs back with a machined overshoot.",
    category: "actions",
    registryFiles: ["registry/emboss/ui/button.tsx"],
    dependencies: ["@base-ui/react", "class-variance-authority"],
    demos: [
      {
        id: "hero",
        title: "Variants",
        file: "demos/button/hero.tsx",
        stageMinHeight: 120,
      },
      {
        id: "sizes",
        title: "Sizes",
        description:
          "Three control heights plus square icon footprints. The lg size meets the 44px touch minimum.",
        file: "demos/button/sizes.tsx",
        stageMinHeight: 120,
      },
      {
        id: "with-icon",
        title: "With icon",
        description: "Icons inherit a 16px footprint unless sized explicitly.",
        file: "demos/button/with-icon.tsx",
        stageMinHeight: 120,
      },
      {
        id: "as-link",
        title: "Composed onto a link",
        description:
          "The render prop hands the button's behavior and depth to any element.",
        file: "demos/button/as-link.tsx",
        stageMinHeight: 120,
      },
    ],
    api: [
      {
        component: "Button",
        description:
          "Extends the native button element. All standard button props are supported.",
        props: [
          {
            name: "variant",
            type: '"default" | "accent" | "danger" | "ghost" | "link"',
            default: '"default"',
            description:
              "Visual role. Accent and danger carry color in addition to depth; ghost rests flat and presses into the surface; link renders as an inline link.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "icon" | "icon-sm" | "icon-lg"',
            default: '"md"',
            description:
              "Control height. The icon sizes render a square footprint for icon-only buttons.",
          },
          {
            name: "render",
            type: "ReactElement | (props, state) => ReactElement",
            description:
              "Replaces the rendered element while keeping behavior, depth, and accessibility wiring.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables interaction and dims the control.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-pressed",
            description:
              "Present while the button is physically held down by pointer or keyboard.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: ["Space"], description: "Activates and holds the press." },
      { keys: ["Enter"], description: "Activates the button." },
    ],
    related: ["kbd", "switch"],
    keywords: ["press", "cta", "submit"],
    gallery: { size: "md", order: 1 },
  },
  {
    slug: "kbd",
    title: "Kbd",
    description:
      "A machined keycap for keyboard shortcuts — a semantic kbd element with a raised, lit-from-above profile.",
    category: "actions",
    registryFiles: ["registry/emboss/ui/kbd.tsx"],
    demos: [
      {
        id: "hero",
        title: "Shortcut",
        file: "demos/kbd/hero.tsx",
        stageMinHeight: 96,
      },
    ],
    api: [
      {
        component: "Kbd",
        description: "Extends the native kbd element.",
        props: [
          {
            name: "children",
            type: "ReactNode",
            required: true,
            description: "The key legend, e.g. ⌘ or Esc.",
          },
        ],
      },
    ],
    related: ["button"],
    keywords: ["keyboard", "shortcut", "keycap"],
    gallery: { size: "sm", order: 2 },
  },
  {
    slug: "card",
    title: "Card",
    description:
      "A surface for grouped content with three seatings: raised off the page, flush with it, or recessed into a well.",
    category: "display",
    registryFiles: ["registry/emboss/ui/card.tsx"],
    dependencies: ["class-variance-authority"],
    demos: [
      {
        id: "hero",
        title: "Raised",
        file: "demos/card/hero.tsx",
        stageMinHeight: 220,
      },
      {
        id: "well",
        title: "Well",
        description:
          "The well variant recesses content into the chassis — built for stats and readouts.",
        file: "demos/card/well.tsx",
        stageMinHeight: 220,
      },
    ],
    api: [
      {
        component: "Card",
        props: [
          {
            name: "variant",
            type: '"raised" | "flush" | "well"',
            default: '"raised"',
            description:
              "Seating relative to the page surface: lifted, level, or recessed.",
          },
        ],
      },
      {
        component:
          "CardHeader / CardTitle / CardDescription / CardContent / CardFooter",
        description:
          "Layout parts. Each renders a div with a data-slot attribute for styling hooks.",
        props: [],
      },
    ],
    related: ["kbd"],
    keywords: ["panel", "surface", "container"],
    gallery: { size: "lg", order: 1 },
  },
  {
    slug: "input",
    title: "Input",
    description:
      "A recessed text well. Focus brightens the floor of the well; invalid state deepens the recess and inks the text in danger.",
    category: "forms",
    registryFiles: ["registry/emboss/ui/input.tsx"],
    dependencies: ["@base-ui/react", "class-variance-authority"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/input/hero.tsx",
        stageMinHeight: 120,
      },
      {
        id: "invalid",
        title: "Invalid",
        description:
          "Invalid state is carried by depth, color, and the aria-invalid attribute together.",
        file: "demos/input/invalid.tsx",
        stageMinHeight: 120,
      },
      {
        id: "disabled",
        title: "Disabled",
        file: "demos/input/disabled.tsx",
        stageMinHeight: 120,
      },
    ],
    api: [
      {
        component: "Input",
        description:
          "Extends the native input element and composes with Base UI Field for label and message wiring.",
        props: [
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "Control height of the well.",
          },
          {
            name: "defaultValue / value / onChange",
            type: "string / string / ChangeEventHandler",
            description: "Standard controlled and uncontrolled usage.",
          },
        ],
      },
    ],
    keyboard: [],
    related: ["switch", "button"],
    keywords: ["text", "field", "form"],
    gallery: { size: "md", order: 1 },
  },
  {
    slug: "switch",
    title: "Switch",
    description:
      "A console slide switch: the thumb travels a milled channel and seats with a sprung settle, with engraved I/O glyphs for state.",
    category: "forms",
    registryFiles: ["registry/emboss/ui/switch.tsx"],
    dependencies: ["@base-ui/react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/switch/hero.tsx",
        stageMinHeight: 96,
      },
      {
        id: "labelled",
        title: "With label",
        description: "Wire a visible label with htmlFor and id.",
        file: "demos/switch/labelled.tsx",
        stageMinHeight: 96,
      },
      {
        id: "disabled",
        title: "Disabled",
        file: "demos/switch/disabled.tsx",
        stageMinHeight: 96,
      },
    ],
    api: [
      {
        component: "Switch",
        props: [
          {
            name: "checked / defaultChecked / onCheckedChange",
            type: "boolean / boolean / (checked) => void",
            description: "Controlled and uncontrolled usage.",
          },
          {
            name: "name / value",
            type: "string / string",
            description:
              "Form participation through a hidden input when used inside a form.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables interaction and dims the control.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-checked / data-unchecked",
            description: "Reflects the current state for styling.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: ["Space"], description: "Toggles the switch." },
      { keys: ["Enter"], description: "Toggles the switch." },
    ],
    related: ["input", "button"],
    keywords: ["toggle", "boolean", "power"],
    gallery: { size: "sm", order: 1 },
  },
  {
    slug: "tabs",
    title: "Tabs",
    description:
      "Layered panels switched by a flush rail of triggers — the active tab seats into the rail like a latched key.",
    category: "navigation",
    registryFiles: ["registry/emboss/ui/tabs.tsx"],
    dependencies: ["@base-ui/react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/tabs/hero.tsx",
        stageMinHeight: 200,
      },
    ],
    api: [
      {
        component: "Tabs",
        description: "The root. Provides value state to the rail and panels.",
        props: [
          {
            name: "value / defaultValue / onValueChange",
            type: "string / string / (value) => void",
            description: "Controlled and uncontrolled selection.",
          },
        ],
      },
      {
        component: "TabsList",
        description: "The recessed rail that houses the triggers.",
        props: [
          {
            name: "activateOnFocus",
            type: "boolean",
            default: "true",
            description:
              "Whether arrow-key focus also selects the tab. Emboss defaults this on.",
          },
        ],
      },
      {
        component: "TabsTrigger",
        props: [
          {
            name: "value",
            type: "string",
            required: true,
            description: "The tab this trigger activates.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-active",
            description: "Present on the active trigger.",
          },
        ],
      },
      {
        component: "TabsContent",
        props: [
          {
            name: "value",
            type: "string",
            required: true,
            description: "The tab this panel belongs to.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        description: "Moves focus and selection along the rail.",
      },
      { keys: ["Home"], description: "Selects the first tab." },
      { keys: ["End"], description: "Selects the last tab." },
    ],
    related: ["button"],
    keywords: ["panels", "switcher"],
    gallery: { size: "md", order: 1 },
  },
];

export const componentBySlug = new Map(
  components.map((entry) => [entry.slug, entry]),
);

const categoryOrder = new Map(categories.map((c) => [c.id, c.order]));

/** Components sorted by category order then title — powers sidebar and pager. */
export const orderedComponents = [...components].sort((a, b) => {
  const byCategory =
    (categoryOrder.get(a.category) ?? 0) - (categoryOrder.get(b.category) ?? 0);
  return byCategory !== 0 ? byCategory : a.title.localeCompare(b.title);
});

/** Flattened docs navigation: getting-started pages then components. */
export const flatNav: { href: string; title: string }[] = [
  ...docsPages.map((page) => ({
    href: page.slug ? `/docs/${page.slug}` : "/docs",
    title: page.title,
  })),
  ...orderedComponents.map((entry) => ({
    href: `/docs/components/${entry.slug}`,
    title: entry.title,
  })),
];
