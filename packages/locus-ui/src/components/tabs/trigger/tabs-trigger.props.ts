import { GetPropDefTypes, PropDef, ReactNodePropDef } from "../../../props/prop-def";

const TabsTriggerPropDefs = {
  /** Unique value shared with the corresponding content. */
  value: {
    type: "string",
    required: true,
  } satisfies PropDef<string>,

  disabled: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /** Decorative icon before the trigger label. */
  icon: {
    type: "reactNode",
  } as ReactNodePropDef,

  /** A numeric count, including zero. */
  count: {
    type: "number",
  } satisfies PropDef<number>,
} as const;

type TabsTriggerInternalProps = GetPropDefTypes<typeof TabsTriggerPropDefs>;

export { TabsTriggerPropDefs };
export type { TabsTriggerInternalProps };
