/** The seven groupings used across the gallery, sidebar, search, and llms.txt. */
type CategoryId =
  | "actions"
  | "forms"
  | "hardware"
  | "display"
  | "navigation"
  | "overlay"
  | "ai";

export interface Category {
  id: CategoryId;
  label: string;
  /** One-liner shown on gallery plates and section intros. */
  blurb: string;
  order: number;
}

interface PropDef {
  name: string;
  /** Rendered as code, e.g. `"sm" | "md" | "lg"`. */
  type: string;
  default?: string;
  required?: boolean;
  description: string;
}

interface DataAttr {
  /** e.g. `data-pressed` */
  attribute: string;
  description: string;
}

/** One exported part of a component, e.g. `CardHeader`. */
export interface ApiSection {
  component: string;
  description?: string;
  props: PropDef[];
  dataAttributes?: DataAttr[];
}

export interface KeyBinding {
  /** Rendered with the Kbd component, e.g. ["Shift", "ArrowUp"]. */
  keys: string[];
  description: string;
}

interface DemoDef {
  /** Unique within the component; demo id `hero` is the page's lead demo. */
  id: string;
  title: string;
  description?: string;
  /** Repo-relative path of the demo source shown in the code well. */
  file: string;
  /** Reserved stage height in px so demos mount with zero layout shift. */
  stageMinHeight?: number;
}

export interface ComponentEntry {
  /** Route segment, registry item name, and install name. */
  slug: string;
  title: string;
  /** One sentence; reused for meta description, cards, and llms.txt. */
  description: string;
  category: CategoryId;
  status?: "stable" | "new";
  /** Repo-relative source files, mirrored against registry.json by CI. */
  registryFiles: string[];
  /** npm packages surfaced in the Manual install tab. */
  dependencies?: string[];
  /** demos[0] is the hero demo at the top of the page. */
  demos: DemoDef[];
  api: ApiSection[];
  keyboard?: KeyBinding[];
  /** Slugs of related components. */
  related?: string[];
  /** Extra search terms. */
  keywords?: string[];
  gallery: { size: "sm" | "md" | "lg"; order: number };
}

export interface DocPage {
  /** Route under /docs ("" for the introduction). */
  slug: string;
  title: string;
  description: string;
}
