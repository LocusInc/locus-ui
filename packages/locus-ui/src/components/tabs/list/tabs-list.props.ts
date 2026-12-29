import { GetPropDefTypes, PropDef } from "../../../props/prop-def";

const TabsListPropDefs = {
  /** Let Tab and Shift+Tab move between enabled triggers before leaving the list. */
  tabNavigation: {
    type: "boolean",
    default: true,
  } satisfies PropDef<boolean>,
} as const;

type TabsListInternalProps = GetPropDefTypes<typeof TabsListPropDefs>;

export { TabsListPropDefs };
export type { TabsListInternalProps };
