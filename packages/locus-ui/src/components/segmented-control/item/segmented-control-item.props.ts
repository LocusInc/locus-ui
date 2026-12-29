import { GetPropDefTypes, PropDef, ReactNodePropDef } from "../../../props/prop-def";

const SegmentedControlItemPropDefs = {
  /** Unique value selected and submitted by this choice. */
  value: {
    type: "string",
    required: true,
  } satisfies PropDef<string>,

  /** Decorative icon preceding the label. */
  icon: {
    type: "reactNode",
  } as ReactNodePropDef,

  /** Optional count. Zero is visible by default. */
  count: {
    type: "number",
  } satisfies PropDef<number>,

  /** Hide a zero count without disabling the choice. */
  hideZero: {
    type: "boolean",
    default: false,
  } satisfies PropDef<boolean>,
} as const;

type SegmentedControlItemInternalProps = GetPropDefTypes<typeof SegmentedControlItemPropDefs>;

export { SegmentedControlItemPropDefs };
export type { SegmentedControlItemInternalProps };
