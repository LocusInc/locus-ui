import { GetPropDefTypes, PropDef } from "../../props/prop-def";

const PanelVariants = ["solid", "outlined", "muted"] as const;

const PanelPropsDefs = {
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

export { PanelInternalProps, PanelPropsDefs, PanelVariants };
