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
  {
    slug: "textarea",
    title: "Textarea",
    description:
      "A multi-line recessed well with focus brightening and content-based growth in supporting browsers.",
    category: "forms",
    registryFiles: ["registry/emboss/ui/textarea.tsx"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/textarea/hero.tsx",
        stageMinHeight: 160,
      },
    ],
    api: [
      {
        component: "Textarea",
        description: "Extends the native textarea element.",
        props: [
          {
            name: "defaultValue / value / onChange",
            type: "string / string / ChangeEventHandler",
            description: "Standard controlled and uncontrolled usage.",
          },
        ],
      },
    ],
    related: ["input"],
    keywords: ["multiline", "notes", "form"],
    gallery: { size: "md", order: 2 },
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    description:
      "A small machined well that fills and rises when checked — state reads through color, shape, and depth together.",
    category: "forms",
    registryFiles: ["registry/emboss/ui/checkbox.tsx"],
    dependencies: ["@base-ui/react", "lucide-react"],
    demos: [
      {
        id: "hero",
        title: "With labels",
        file: "demos/checkbox/hero.tsx",
        stageMinHeight: 160,
      },
    ],
    api: [
      {
        component: "Checkbox",
        props: [
          {
            name: "checked / defaultChecked / onCheckedChange",
            type: "boolean / boolean / (checked) => void",
            description: "Controlled and uncontrolled usage.",
          },
          {
            name: "indeterminate",
            type: "boolean",
            default: "false",
            description:
              "Mixed state for subset selection; exposed as aria-checked=mixed.",
          },
          {
            name: "name / value",
            type: "string / string",
            description: "Form participation through a hidden input.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-checked / data-unchecked / data-indeterminate",
            description: "Reflects the current state for styling.",
          },
        ],
      },
    ],
    keyboard: [{ keys: ["Space"], description: "Toggles the checkbox." }],
    related: ["switch", "radio-group"],
    keywords: ["check", "boolean", "form"],
    gallery: { size: "sm", order: 3 },
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    description:
      "Recessed circular wells where the selected option seats an embossed accent pin; arrow keys rove between options.",
    category: "forms",
    registryFiles: ["registry/emboss/ui/radio-group.tsx"],
    dependencies: ["@base-ui/react"],
    demos: [
      {
        id: "hero",
        title: "With labels",
        file: "demos/radio-group/hero.tsx",
        stageMinHeight: 160,
      },
    ],
    api: [
      {
        component: "RadioGroup",
        props: [
          {
            name: "value / defaultValue / onValueChange",
            type: "string / string / (value) => void",
            description: "Controlled and uncontrolled selection.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables the whole group.",
          },
        ],
      },
      {
        component: "RadioGroupItem",
        props: [
          {
            name: "value",
            type: "string",
            required: true,
            description: "The option this item represents.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-checked / data-unchecked",
            description: "Reflects the selection for styling.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ["ArrowUp", "ArrowDown"],
        description: "Moves selection between options.",
      },
      { keys: ["Space"], description: "Selects the focused option." },
    ],
    related: ["checkbox", "select"],
    keywords: ["options", "choice", "form"],
    gallery: { size: "sm", order: 4 },
  },
  {
    slug: "select",
    title: "Select",
    description:
      "A picker with an embossed trigger and a floating option list; the highlighted option presses into the surface as you traverse.",
    category: "forms",
    registryFiles: ["registry/emboss/ui/select.tsx"],
    dependencies: ["@base-ui/react", "lucide-react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/select/hero.tsx",
        stageMinHeight: 160,
      },
    ],
    api: [
      {
        component: "Select",
        description: "The root; renders no element of its own.",
        props: [
          {
            name: "value / defaultValue / onValueChange",
            type: "string / string / (value) => void",
            description: "Controlled and uncontrolled selection.",
          },
          {
            name: "open / defaultOpen / onOpenChange",
            type: "boolean / boolean / (open) => void",
            description: "Controlled and uncontrolled open state.",
          },
        ],
      },
      {
        component: "SelectTrigger / SelectValue",
        description:
          "The embossed control and the rendered current value. The chevron icon is built in.",
        props: [],
        dataAttributes: [
          {
            attribute: "data-popup-open",
            description: "Present on the trigger while the list is open.",
          },
        ],
      },
      {
        component: "SelectContent / SelectItem / SelectGroup / SelectLabel",
        description:
          "The floating list and its options. Items show a trailing check when selected.",
        props: [
          {
            name: "value (SelectItem)",
            type: "string",
            required: true,
            description: "The option value.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-highlighted",
            description: "Present on the option under the pointer or cursor.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ["Enter", "Space"],
        description: "Opens the list; selects the highlighted option.",
      },
      {
        keys: ["ArrowUp", "ArrowDown"],
        description: "Moves the highlight through the options.",
      },
      { keys: ["Esc"], description: "Closes the list." },
    ],
    related: ["radio-group", "input"],
    keywords: ["picker", "dropdown", "listbox"],
    gallery: { size: "md", order: 5 },
  },
  {
    slug: "slider",
    title: "Slider",
    description:
      "A fader with a milled channel, an embossed accent fill, and a thumb that lifts to a higher elevation while dragged.",
    category: "forms",
    registryFiles: ["registry/emboss/ui/slider.tsx"],
    dependencies: ["@base-ui/react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/slider/hero.tsx",
        stageMinHeight: 120,
      },
    ],
    api: [
      {
        component: "Slider",
        description:
          "Single-value slider. The accessible name belongs to the thumb, which wraps a native range input.",
        props: [
          {
            name: "value / defaultValue / onValueChange",
            type: "number / number / (value) => void",
            description: "Controlled and uncontrolled usage.",
          },
          {
            name: "min / max / step",
            type: "number / number / number",
            default: "0 / 100 / 1",
            description: "Range and keyboard step.",
          },
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "Fader direction.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-dragging",
            description: "Present on the thumb while it is being dragged.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        description: "Adjusts by one step.",
      },
      { keys: ["Home"], description: "Jumps to the minimum." },
      { keys: ["End"], description: "Jumps to the maximum." },
    ],
    related: ["switch"],
    keywords: ["fader", "range", "gain"],
    gallery: { size: "md", order: 6 },
  },
  {
    slug: "input-otp",
    title: "Input OTP",
    description:
      "A one-time-code field rendered as a row of milled cells over a single real input — paste, autofill, and screen readers all behave normally.",
    category: "forms",
    registryFiles: ["registry/emboss/ui/input-otp.tsx"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/input-otp/hero.tsx",
        stageMinHeight: 120,
      },
    ],
    api: [
      {
        component: "InputOtp",
        description:
          "Extends the native input element. Editing happens at the end of the value, like a terminal prompt.",
        props: [
          {
            name: "length",
            type: "number",
            default: "6",
            description: "Number of character cells.",
          },
          {
            name: "value / defaultValue / onValueChange",
            type: "string / string / (value) => void",
            description: "Controlled and uncontrolled usage.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-active",
            description:
              "Present on the cell that will receive the next character while focused.",
          },
        ],
      },
    ],
    related: ["input"],
    keywords: ["otp", "code", "verification", "2fa"],
    gallery: { size: "md", order: 7 },
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    description:
      "A floating micro-plate that labels a control on hover or focus, with mono shortcut hints.",
    category: "overlay",
    registryFiles: ["registry/emboss/ui/tooltip.tsx"],
    dependencies: ["@base-ui/react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/tooltip/hero.tsx",
        stageMinHeight: 120,
      },
    ],
    api: [
      {
        component: "TooltipProvider",
        description:
          "Groups tooltips so neighbors open without re-waiting the delay.",
        props: [
          {
            name: "delay",
            type: "number",
            default: "600",
            description:
              "Hover delay in milliseconds before the tooltip opens.",
          },
        ],
      },
      {
        component: "Tooltip / TooltipTrigger / TooltipContent",
        description:
          "Root state, the anchored control, and the floating plate.",
        props: [
          {
            name: "sideOffset",
            type: "number",
            default: "8",
            description: "Gap between trigger and plate (TooltipContent).",
          },
        ],
      },
    ],
    keyboard: [
      { keys: ["Tab"], description: "Focusing the trigger shows the tooltip." },
      { keys: ["Esc"], description: "Hides the tooltip." },
    ],
    related: ["popover", "kbd"],
    keywords: ["hint", "label"],
    gallery: { size: "sm", order: 4 },
  },
  {
    slug: "popover",
    title: "Popover",
    description:
      "A floating panel anchored to its trigger, with title and description wired for assistive tech.",
    category: "overlay",
    registryFiles: ["registry/emboss/ui/popover.tsx"],
    dependencies: ["@base-ui/react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/popover/hero.tsx",
        stageMinHeight: 140,
      },
    ],
    api: [
      {
        component: "Popover / PopoverTrigger / PopoverContent",
        description:
          "Root state, anchored trigger, and the floating panel. Title and description parts label the panel.",
        props: [
          {
            name: "open / defaultOpen / onOpenChange",
            type: "boolean / boolean / (open) => void",
            description: "Controlled and uncontrolled open state.",
          },
          {
            name: "sideOffset",
            type: "number",
            default: "8",
            description: "Gap between trigger and panel (PopoverContent).",
          },
        ],
      },
    ],
    keyboard: [
      { keys: ["Esc"], description: "Closes the popover and returns focus." },
    ],
    related: ["tooltip", "dialog"],
    keywords: ["panel", "anchored"],
    gallery: { size: "md", order: 5 },
  },
  {
    slug: "dialog",
    title: "Dialog",
    description:
      "A modal plate at the highest float elevation; the page physically recesses behind it while focus is trapped.",
    category: "overlay",
    registryFiles: ["registry/emboss/ui/dialog.tsx"],
    dependencies: ["@base-ui/react", "lucide-react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/dialog/hero.tsx",
        stageMinHeight: 140,
      },
    ],
    api: [
      {
        component: "Dialog / DialogTrigger / DialogContent",
        description:
          "Root state, trigger, and the modal plate. DialogTitle and DialogDescription are required for accessible naming; DialogClose closes from inside.",
        props: [
          {
            name: "open / defaultOpen / onOpenChange",
            type: "boolean / boolean / (open) => void",
            description: "Controlled and uncontrolled open state.",
          },
          {
            name: "showClose",
            type: "boolean",
            default: "true",
            description:
              "Whether DialogContent renders the corner close button.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ["Esc"],
        description: "Closes the dialog and returns focus to the trigger.",
      },
      {
        keys: ["Tab"],
        description: "Cycles focus inside the dialog while open.",
      },
    ],
    related: ["sheet", "popover"],
    keywords: ["modal", "confirm"],
    gallery: { size: "md", order: 1 },
  },
  {
    slug: "sheet",
    title: "Sheet",
    description:
      "An edge-anchored tray that slides in from any side and hovers above the page with a live penumbra.",
    category: "overlay",
    registryFiles: ["registry/emboss/ui/sheet.tsx"],
    dependencies: [
      "@base-ui/react",
      "class-variance-authority",
      "lucide-react",
    ],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/sheet/hero.tsx",
        stageMinHeight: 140,
      },
    ],
    api: [
      {
        component: "Sheet / SheetTrigger / SheetContent",
        description:
          "Root state, trigger, and the edge tray. SheetTitle and SheetDescription label the tray.",
        props: [
          {
            name: "side",
            type: '"top" | "right" | "bottom" | "left"',
            default: '"right"',
            description: "Which edge the tray is anchored to (SheetContent).",
          },
          {
            name: "open / defaultOpen / onOpenChange",
            type: "boolean / boolean / (open) => void",
            description: "Controlled and uncontrolled open state.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ["Esc"],
        description: "Closes the sheet and returns focus to the trigger.",
      },
    ],
    related: ["dialog"],
    keywords: ["drawer", "tray", "panel"],
    gallery: { size: "md", order: 2 },
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    description:
      "A floating menu of actions with submenus, checkbox and radio items; the highlighted row presses momentarily into the surface.",
    category: "overlay",
    registryFiles: ["registry/emboss/ui/dropdown-menu.tsx"],
    dependencies: ["@base-ui/react", "lucide-react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/dropdown-menu/hero.tsx",
        stageMinHeight: 140,
      },
    ],
    api: [
      {
        component: "DropdownMenu / DropdownMenuTrigger / DropdownMenuContent",
        description: "Root state, trigger, and the floating list.",
        props: [
          {
            name: "sideOffset",
            type: "number",
            default: "6",
            description: "Gap between trigger and menu (DropdownMenuContent).",
          },
        ],
      },
      {
        component: "DropdownMenuItem",
        props: [
          {
            name: "variant",
            type: '"default" | "destructive"',
            default: '"default"',
            description: "Destructive items carry danger ink.",
          },
          {
            name: "onClick",
            type: "MouseEventHandler",
            description: "Runs when the item is activated.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-highlighted",
            description: "Present on the virtually focused item.",
          },
        ],
      },
      {
        component:
          "DropdownMenuCheckboxItem / DropdownMenuRadioGroup / DropdownMenuRadioItem",
        description: "Stateful items with check and radio indicators.",
        props: [
          {
            name: "checked / defaultChecked / onCheckedChange",
            type: "boolean / boolean / (checked) => void",
            description: "Checkbox item state (checkbox items).",
          },
        ],
      },
      {
        component:
          "DropdownMenuLabel / DropdownMenuSeparator / DropdownMenuGroup / DropdownMenuSub*",
        description:
          "Engraved group labels, machined separators, grouping, and submenu parts.",
        props: [],
      },
    ],
    keyboard: [
      {
        keys: ["ArrowDown", "ArrowUp"],
        description: "Moves the highlight through the menu.",
      },
      { keys: ["Enter"], description: "Activates the highlighted item." },
      { keys: ["ArrowRight"], description: "Opens a submenu." },
      { keys: ["Esc"], description: "Closes the menu and returns focus." },
    ],
    related: ["select", "command"],
    keywords: ["menu", "actions", "context"],
    gallery: { size: "md", order: 3 },
  },
  {
    slug: "toast",
    title: "Toast",
    description:
      "Floating notification plates with an imperative handle — call toast.add anywhere and the mounted Toaster renders it.",
    category: "overlay",
    registryFiles: ["registry/emboss/ui/toast.tsx"],
    dependencies: ["@base-ui/react", "lucide-react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/toast/hero.tsx",
        stageMinHeight: 120,
      },
    ],
    api: [
      {
        component: "Toaster",
        description:
          "Mount once near the app root; renders the stacked plates in the bottom-right corner.",
        props: [
          {
            name: "className",
            type: "string",
            description: "Extends the viewport, e.g. to reposition the stack.",
          },
        ],
      },
      {
        component: "toast",
        description:
          "The imperative manager. toast.add({ title, description, type }) returns an id; toast.close(id) dismisses; toast.promise(promise, { loading, success, error }) tracks an async task.",
        props: [
          {
            name: "timeout",
            type: "number",
            default: "5000",
            description:
              "Auto-dismiss delay for an added toast, in milliseconds.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: ["F6"], description: "Moves focus to the toast viewport." },
    ],
    related: ["dialog"],
    keywords: ["notification", "snackbar", "alert"],
    gallery: { size: "sm", order: 6 },
  },
  {
    slug: "command",
    title: "Command",
    description:
      "A filtering command list with combobox semantics — the virtual highlight walks visible options while focus stays in the input.",
    category: "overlay",
    registryFiles: ["registry/emboss/ui/command.tsx"],
    dependencies: ["lucide-react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/command/hero.tsx",
        stageMinHeight: 320,
      },
    ],
    api: [
      {
        component: "Command / CommandInput / CommandList / CommandEmpty",
        description:
          "The filtering container, its combobox input, the listbox, and the no-results state.",
        props: [],
      },
      {
        component: "CommandGroup",
        description:
          "A labelled group that hides itself when none of its items match.",
        props: [
          {
            name: "heading",
            type: "string",
            required: true,
            description: "The engraved group label.",
          },
        ],
      },
      {
        component: "CommandItem",
        props: [
          {
            name: "value",
            type: "string",
            required: true,
            description: "The text the item is filtered by.",
          },
          {
            name: "keywords",
            type: "string[]",
            description: "Extra search terms.",
          },
          {
            name: "onSelect",
            type: "() => void",
            description: "Runs on Enter or click.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Removes the item from filtering and selection.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-active",
            description: "Present on the virtually highlighted option.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ["ArrowDown", "ArrowUp"],
        description: "Moves the highlight through visible options.",
      },
      {
        keys: ["Home", "End"],
        description: "Jumps to the first or last option.",
      },
      { keys: ["Enter"], description: "Selects the highlighted option." },
    ],
    related: ["dropdown-menu", "input"],
    keywords: ["palette", "search", "cmdk"],
    gallery: { size: "lg", order: 7 },
  },
  {
    slug: "badge",
    title: "Badge",
    description:
      "An etched part-number chip in neutral, semantic, and outline tints — the label text always carries the meaning.",
    category: "display",
    registryFiles: ["registry/emboss/ui/badge.tsx"],
    dependencies: ["class-variance-authority"],
    demos: [
      {
        id: "hero",
        title: "Variants",
        file: "demos/badge/hero.tsx",
        stageMinHeight: 96,
      },
    ],
    api: [
      {
        component: "Badge",
        description: "Extends the native span element.",
        props: [
          {
            name: "variant",
            type: '"neutral" | "accent" | "positive" | "warning" | "danger" | "outline"',
            default: '"neutral"',
            description:
              "Tint of the chip; semantic variants use the matching surface tints.",
          },
        ],
      },
    ],
    related: ["card", "table"],
    keywords: ["chip", "tag", "status"],
    gallery: { size: "sm", order: 3 },
  },
  {
    slug: "separator",
    title: "Separator",
    description:
      "A machined score line — a hairline groove whose catch-light follows the global light source.",
    category: "display",
    registryFiles: ["registry/emboss/ui/separator.tsx"],
    dependencies: ["@base-ui/react"],
    demos: [
      {
        id: "hero",
        title: "Both orientations",
        file: "demos/separator/hero.tsx",
        stageMinHeight: 140,
      },
    ],
    api: [
      {
        component: "Separator",
        props: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "Direction of the score line.",
          },
        ],
      },
    ],
    related: ["card"],
    keywords: ["divider", "rule", "hr"],
    gallery: { size: "sm", order: 5 },
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    description:
      "A debossed empty pocket awaiting content, with a slow light sheen sweeping across it.",
    category: "display",
    registryFiles: ["registry/emboss/ui/skeleton.tsx"],
    demos: [
      {
        id: "hero",
        title: "Loading row",
        file: "demos/skeleton/hero.tsx",
        stageMinHeight: 120,
      },
    ],
    api: [
      {
        component: "Skeleton",
        description:
          "Extends the native div element; size it with width and height classes.",
        props: [],
      },
    ],
    related: ["avatar", "card"],
    keywords: ["loading", "placeholder", "shimmer"],
    gallery: { size: "sm", order: 6 },
  },
  {
    slug: "table",
    title: "Table",
    description:
      "A semantic table with engraved hairline rules, an etched header strip, and tint-first hover rows.",
    category: "display",
    registryFiles: ["registry/emboss/ui/table.tsx"],
    demos: [
      {
        id: "hero",
        title: "Channel list",
        file: "demos/table/hero.tsx",
        stageMinHeight: 220,
      },
    ],
    api: [
      {
        component:
          "Table / TableHeader / TableBody / TableFooter / TableRow / TableHead / TableCell / TableCaption",
        description:
          "Semantic table parts; the container scrolls horizontally when columns overflow. Numeric columns should use font-mono tabular-nums.",
        props: [],
        dataAttributes: [
          {
            attribute: "data-selected",
            description:
              "Set it on a TableRow to latch the row into the surface.",
          },
        ],
      },
    ],
    related: ["card", "badge"],
    keywords: ["data", "grid", "rows"],
    gallery: { size: "lg", order: 2 },
  },
  {
    slug: "accordion",
    title: "Accordion",
    description:
      "Disclosure rows machined into one housing — the open panel recesses into the chassis with a sprung height transition.",
    category: "display",
    registryFiles: ["registry/emboss/ui/accordion.tsx"],
    dependencies: ["@base-ui/react", "lucide-react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/accordion/hero.tsx",
        stageMinHeight: 280,
      },
    ],
    api: [
      {
        component: "Accordion",
        description:
          "The housing. Pass an array value since multiple panels may open.",
        props: [
          {
            name: "value / defaultValue / onValueChange",
            type: "string[] / string[] / (value) => void",
            description: "Controlled and uncontrolled open panels.",
          },
          {
            name: "multiple",
            type: "boolean",
            default: "false",
            description: "Allow several panels open at once.",
          },
        ],
      },
      {
        component: "AccordionItem / AccordionTrigger / AccordionContent",
        description:
          "One row: its value, the flush trigger, and the recessed panel.",
        props: [
          {
            name: "value",
            type: "string",
            required: true,
            description: "Identifies the item (AccordionItem).",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ["ArrowDown", "ArrowUp"],
        description: "Moves focus between triggers.",
      },
      { keys: ["Enter"], description: "Toggles the focused panel." },
      { keys: ["Space"], description: "Toggles the focused panel." },
    ],
    related: ["tabs", "card"],
    keywords: ["faq", "disclosure", "collapse"],
    gallery: { size: "md", order: 4 },
  },
  {
    slug: "avatar",
    title: "Avatar",
    description:
      "A portrait set into a machined bezel — the image sits debossed inside the ring and the fallback engraves mono initials.",
    category: "display",
    registryFiles: ["registry/emboss/ui/avatar.tsx"],
    dependencies: ["@base-ui/react", "class-variance-authority"],
    demos: [
      {
        id: "hero",
        title: "Sizes and fallback",
        file: "demos/avatar/hero.tsx",
        stageMinHeight: 100,
      },
    ],
    api: [
      {
        component: "Avatar / AvatarImage / AvatarFallback",
        description:
          "The bezel, the portrait, and the engraved initials shown while the image loads or fails.",
        props: [
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "Diameter of the bezel (Avatar).",
          },
          {
            name: "src / alt",
            type: "string / string",
            description: "Image source and description (AvatarImage).",
          },
        ],
      },
    ],
    related: ["badge", "skeleton"],
    keywords: ["portrait", "profile", "initials"],
    gallery: { size: "sm", order: 7 },
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    description:
      "A trail of locations where the current page sits gently debossed and carries aria-current.",
    category: "navigation",
    registryFiles: ["registry/emboss/ui/breadcrumb.tsx"],
    dependencies: ["lucide-react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/breadcrumb/hero.tsx",
        stageMinHeight: 96,
      },
    ],
    api: [
      {
        component:
          "Breadcrumb / BreadcrumbList / BreadcrumbItem / BreadcrumbLink / BreadcrumbPage / BreadcrumbSeparator / BreadcrumbEllipsis",
        description:
          "Semantic nav, ordered list, links, the latched current page, and presentation-only separators.",
        props: [],
      },
    ],
    related: ["pagination", "tabs"],
    keywords: ["trail", "path", "nav"],
    gallery: { size: "md", order: 2 },
  },
  {
    slug: "pagination",
    title: "Pagination",
    description:
      "Page navigation where the current page is a latched, pressed-in key with tabular numerals.",
    category: "navigation",
    registryFiles: ["registry/emboss/ui/pagination.tsx"],
    dependencies: ["lucide-react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/pagination/hero.tsx",
        stageMinHeight: 96,
      },
    ],
    api: [
      {
        component:
          "Pagination / PaginationContent / PaginationLink / PaginationPrevious / PaginationNext / PaginationEllipsis",
        description:
          "A labelled nav of page links rendered as anchors — wire href (or compose with your router's Link via the className).",
        props: [
          {
            name: "isActive",
            type: "boolean",
            default: "false",
            description:
              "Marks the current page: latched depth plus aria-current (PaginationLink).",
          },
        ],
      },
    ],
    related: ["breadcrumb", "button"],
    keywords: ["pages", "paging"],
    gallery: { size: "md", order: 3 },
  },
  {
    slug: "segmented-control",
    title: "Segmented Control",
    description:
      "A bank of positions milled into one housing — a debossed carriage glides between segments with a sprung settle.",
    category: "navigation",
    registryFiles: ["registry/emboss/ui/segmented-control.tsx"],
    dependencies: ["@base-ui/react", "motion"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/segmented-control/hero.tsx",
        stageMinHeight: 96,
      },
    ],
    api: [
      {
        component: "SegmentedControl",
        description:
          "Radio-group semantics: exactly one segment is always engaged. Label the group with aria-label.",
        props: [
          {
            name: "value / defaultValue / onValueChange",
            type: "string / string / (value) => void",
            description: "Controlled and uncontrolled selection.",
          },
        ],
      },
      {
        component: "SegmentedControlItem",
        props: [
          {
            name: "value",
            type: "string",
            required: true,
            description: "The position this segment represents.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Removes the segment from selection.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-checked",
            description: "Present on the engaged segment.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        description: "Moves the carriage to the previous or next segment.",
      },
      { keys: ["Space"], description: "Engages the focused segment." },
    ],
    related: ["tabs", "radio-group"],
    keywords: ["segments", "toggle group", "switcher"],
    gallery: { size: "md", order: 4 },
  },
  {
    slug: "progress",
    title: "Progress",
    description:
      "A milled channel filling with accent — indeterminate state sweeps instead of pretending to know the total.",
    category: "hardware",
    registryFiles: ["registry/emboss/ui/progress.tsx"],
    dependencies: ["@base-ui/react"],
    demos: [
      {
        id: "hero",
        title: "Determinate",
        file: "demos/progress/hero.tsx",
        stageMinHeight: 120,
      },
    ],
    api: [
      {
        component: "Progress",
        description:
          "Pass value={null} for indeterminate. Label with aria-label or the ProgressLabel part.",
        props: [
          {
            name: "value",
            type: "number | null",
            required: true,
            description:
              "Current progress; null renders the indeterminate sweep.",
          },
          {
            name: "min / max",
            type: "number / number",
            default: "0 / 100",
            description: "Range of the channel.",
          },
        ],
      },
      {
        component: "ProgressLabel / ProgressValue",
        description:
          "Optional labelled readout parts, wired to the progressbar by the primitive.",
        props: [],
      },
    ],
    related: ["meter", "skeleton"],
    keywords: ["loading", "bar", "percent"],
    gallery: { size: "md", order: 4 },
  },
  {
    slug: "stepper",
    title: "Stepper",
    description:
      "A machined number input — a mono readout milled into the chassis, flanked by keycap buttons that auto-repeat when held.",
    category: "hardware",
    registryFiles: ["registry/emboss/ui/stepper.tsx"],
    dependencies: ["@base-ui/react", "lucide-react"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/stepper/hero.tsx",
        stageMinHeight: 100,
      },
    ],
    api: [
      {
        component: "Stepper",
        description:
          "Extends the underlying number field root. The readout is also a scrub area — drag it horizontally to change the value.",
        props: [
          {
            name: "value / defaultValue / onValueChange",
            type: "number / number / (value) => void",
            description: "Controlled and uncontrolled usage.",
          },
          {
            name: "min / max / step",
            type: "number / number / number",
            description: "Range and step of the field.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables the field and keycaps.",
          },
        ],
      },
    ],
    keyboard: [
      { keys: ["ArrowUp", "ArrowDown"], description: "Steps the value." },
      { keys: ["Home", "End"], description: "Jumps to min or max." },
    ],
    related: ["knob", "input"],
    keywords: ["number", "spinner", "increment"],
    gallery: { size: "sm", order: 2 },
  },
  {
    slug: "knob",
    title: "Knob",
    description:
      "A rotary control machined into a recess — drag vertically to turn it, pro-audio style, or drive it entirely from the keyboard.",
    category: "hardware",
    registryFiles: ["registry/emboss/ui/knob.tsx"],
    dependencies: ["motion"],
    demos: [
      {
        id: "hero",
        title: "Default",
        file: "demos/knob/hero.tsx",
        stageMinHeight: 180,
      },
      {
        id: "channel-strip",
        title: "The channel strip",
        description:
          "Every hardware control on one plate: knob, fader, meter, trim stepper, width segments, and the power switch.",
        file: "demos/knob/channel-strip.tsx",
        stageMinHeight: 320,
      },
    ],
    api: [
      {
        component: "Knob",
        description:
          "A custom slider: role=slider with full value semantics. Always provide aria-label or aria-labelledby.",
        props: [
          {
            name: "value / defaultValue / onValueChange",
            type: "number / number / (value) => void",
            description: "Controlled and uncontrolled usage.",
          },
          {
            name: "min / max / step",
            type: "number / number / number",
            default: "0 / 100 / 1",
            description: "Range and step of the dial.",
          },
          {
            name: "getValueText",
            type: "(value) => string",
            description:
              "Formats the announced value, e.g. degrees or decibels.",
          },
          {
            name: "size",
            type: '"md" | "lg"',
            default: '"md"',
            description: "Diameter of the recess.",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "Disables interaction.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-disabled",
            description: "Present while disabled.",
          },
        ],
      },
    ],
    keyboard: [
      {
        keys: ["ArrowUp", "ArrowRight"],
        description: "Raises the value by one step.",
      },
      {
        keys: ["ArrowDown", "ArrowLeft"],
        description: "Lowers the value by one step.",
      },
      {
        keys: ["Shift", "ArrowUp"],
        description: "Coarse move: ten steps at once.",
      },
      { keys: ["PageUp", "PageDown"], description: "Jumps ten steps." },
      { keys: ["Home", "End"], description: "Jumps to min or max." },
    ],
    related: ["slider", "stepper"],
    keywords: ["rotary", "dial", "pot"],
    gallery: { size: "md", order: 1 },
  },
  {
    slug: "meter",
    title: "Meter",
    description:
      "A level meter milled into the chassis — zone colors are painted into the channel and a shutter covers what the value hasn't reached.",
    category: "hardware",
    registryFiles: ["registry/emboss/ui/meter.tsx"],
    dependencies: ["@base-ui/react"],
    demos: [
      {
        id: "hero",
        title: "Live level",
        file: "demos/meter/hero.tsx",
        stageMinHeight: 120,
      },
    ],
    api: [
      {
        component: "Meter",
        description:
          "Read-only meter semantics from the primitive; label with aria-label or the MeterLabel part.",
        props: [
          {
            name: "value",
            type: "number",
            required: true,
            description: "Current reading.",
          },
          {
            name: "min / max",
            type: "number / number",
            default: "0 / 100",
            description: "Range of the scale.",
          },
          {
            name: "warnAt / dangerAt",
            type: "number / number",
            default: "0.7 / 0.9",
            description: "Zone boundaries as fractions of the range.",
          },
        ],
      },
      {
        component: "MeterLabel / MeterValue",
        description:
          "Optional labelled readout parts, wired to the meter by the primitive.",
        props: [],
      },
    ],
    related: ["progress", "knob"],
    keywords: ["level", "vu", "gauge"],
    gallery: { size: "md", order: 3 },
  },
  {
    slug: "chat-message",
    title: "Chat Message",
    description:
      "A conversation surface with physical turn-taking — user messages are placed onto the surface, assistant messages are milled into it.",
    category: "ai",
    registryFiles: ["registry/emboss/ui/chat-message.tsx"],
    dependencies: ["class-variance-authority"],
    demos: [
      {
        id: "hero",
        title: "A streaming exchange",
        file: "demos/chat-message/hero.tsx",
        stageMinHeight: 280,
      },
    ],
    api: [
      {
        component: "ChatLog",
        description:
          "The conversation container: role=log makes appended messages announce politely. Label it with aria-label.",
        props: [],
      },
      {
        component: "ChatMessage",
        props: [
          {
            name: "from",
            type: '"user" | "assistant" | "system"',
            default: '"assistant"',
            description:
              "Who is speaking; sets alignment and depth (placed plate, milled output, or flush annotation).",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-from",
            description: "Reflects the speaker for styling.",
          },
        ],
      },
    ],
    related: ["thinking-indicator", "streaming-text"],
    keywords: ["conversation", "assistant", "bubble"],
    gallery: { size: "lg", order: 1 },
  },
  {
    slug: "thinking-indicator",
    title: "Thinking Indicator",
    description:
      "Three pockets breathe between recessed and flush while the assistant works — a status region with visible text.",
    category: "ai",
    registryFiles: ["registry/emboss/ui/thinking-indicator.tsx"],
    demos: [
      {
        id: "hero",
        title: "Default and labelled",
        file: "demos/thinking-indicator/hero.tsx",
        stageMinHeight: 140,
      },
    ],
    api: [
      {
        component: "ThinkingIndicator",
        props: [
          {
            name: "label",
            type: "string",
            default: '"Thinking…"',
            description:
              "Visible status text, also announced to screen readers.",
          },
        ],
      },
    ],
    related: ["streaming-text", "chat-message"],
    keywords: ["loading", "working", "status"],
    gallery: { size: "sm", order: 2 },
  },
  {
    slug: "streaming-text",
    title: "Streaming Text",
    description:
      "Token-streaming text whose tail fades as if still being machined, with a blinking caret slab and aria-busy semantics.",
    category: "ai",
    registryFiles: ["registry/emboss/ui/streaming-text.tsx"],
    demos: [
      {
        id: "hero",
        title: "Replayable stream",
        file: "demos/streaming-text/hero.tsx",
        stageMinHeight: 200,
      },
    ],
    api: [
      {
        component: "StreamingText",
        props: [
          {
            name: "text",
            type: "string",
            required: true,
            description: "The text received so far.",
          },
          {
            name: "isStreaming",
            type: "boolean",
            default: "false",
            description:
              "While true: the tail fades, the caret blinks, and aria-busy is set.",
          },
        ],
        dataAttributes: [
          {
            attribute: "data-streaming",
            description: "Present while text is still arriving.",
          },
        ],
      },
    ],
    related: ["chat-message", "thinking-indicator"],
    keywords: ["tokens", "typewriter", "llm"],
    gallery: { size: "md", order: 3 },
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
