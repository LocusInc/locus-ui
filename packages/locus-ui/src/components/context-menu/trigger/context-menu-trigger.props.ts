import { GetPropDefTypes, PropDef } from "../../../props/prop-def";

const ContextMenuTriggerPropDefs = {
  /** Leave the browser context menu available and skip keyboard activation. */
  disabled: {
    type: "boolean",
  } satisfies PropDef<boolean>,
} as const;

type ContextMenuTriggerInternalProps = GetPropDefTypes<typeof ContextMenuTriggerPropDefs>;

export { ContextMenuTriggerPropDefs };
export type { ContextMenuTriggerInternalProps };
