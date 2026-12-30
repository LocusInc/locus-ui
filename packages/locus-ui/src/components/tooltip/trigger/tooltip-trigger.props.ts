import { GetPropDefTypes, PropDef } from "../../../props/prop-def";

const TooltipTriggerPropsDefs = {
  /**
   * Uses the child element as the trigger instead of rendering a button.
   */
  asChild: {
    type: "boolean",
    default: false,
  } satisfies PropDef<boolean>,
} as const;

type TooltipTriggerInternalProps = GetPropDefTypes<
  typeof TooltipTriggerPropsDefs
>;

export type { TooltipTriggerInternalProps };
export { TooltipTriggerPropsDefs };
