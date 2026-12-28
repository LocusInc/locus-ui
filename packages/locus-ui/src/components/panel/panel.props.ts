import { GetPropDefTypes, PropDef } from "../../props/prop-def";

const PanelElements = [
  "div",
  "section",
  "article",
  "aside",
  "header",
  "footer",
  "nav",
  "main",
] as const;

type PanelElement = (typeof PanelElements)[number];

const PanelVariants = ["solid", "outlined", "muted"] as const;

const PanelPropsDefs = {
  /** Select the HTML element that describes the panel's content. */
  as: {
    type: "enum",
    values: PanelElements,
    default: "div",
  } satisfies PropDef<PanelElement>,

  /**
   * Sets the variant style of the panel ("solid", "outlined", or "muted").
   */
  variant: {
    type: "enum",
    values: PanelVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof PanelVariants)[number]>,
} as const;

type PanelInternalProps = GetPropDefTypes<typeof PanelPropsDefs>;

export { PanelPropsDefs, PanelVariants };
export type { PanelElement, PanelInternalProps };
