import { GetPropDefTypes, PropDef } from "../../../props/prop-def";

const TooltipVariants = ["solid", "outlined", "muted"] as const;

const TooltipContentPropsDefs = {
  /**
   * Sets the variant style of the tooltip ("solid", "outlined", or "muted").
   */
  variant: {
    type: "enum",
    values: TooltipVariants,
  } satisfies PropDef<(typeof TooltipVariants)[number]>,
} as const;

type TooltipContentInternalProps = GetPropDefTypes<
  typeof TooltipContentPropsDefs
>;

export type { TooltipContentInternalProps };
export { TooltipContentPropsDefs };
