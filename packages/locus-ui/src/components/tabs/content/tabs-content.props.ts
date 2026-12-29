import { GetPropDefTypes, PropDef } from "../../../props/prop-def";
import { TabsTriggerPropDefs } from "../trigger/tabs-trigger.props";

const TabsContentPropDefs = {
  value: TabsTriggerPropDefs.value,

  /** Defaults to 0 for the active panel. Use -1 when the first meaningful content is already focusable. */
  tabIndex: {
    type: "number",
    default: 0,
  } satisfies PropDef<number>,
} as const;

type TabsContentInternalProps = GetPropDefTypes<typeof TabsContentPropDefs>;

export { TabsContentPropDefs };
export type { TabsContentInternalProps };
