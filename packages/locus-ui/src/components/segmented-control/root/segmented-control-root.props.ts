import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";

const SegmentedControlVariants = ["solid", "outlined", "muted", "clear"] as const;

const SegmentedControlRootPropDefs = {
  /** Selected value when controlled. */
  value: {
    type: "string",
  } satisfies PropDef<string>,

  /** Initial selection restored on form reset. */
  defaultValue: {
    type: "string",
  } satisfies PropDef<string>,

  /** Called when the user selects a different segment. */
  onValueChange: {
    type: "function",
  } as FunctionPropDef<(value: string) => void>,

  /** Require a selection before submitting the form. */
  required: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /**
   * Sets the variant style of the segmented control ("solid", "outlined", "muted", or "clear").
   */
  variant: {
    type: "enum",
    values: SegmentedControlVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof SegmentedControlVariants)[number]>,

  /** Fit each label or divide the available width evenly. */
  layout: {
    type: "enum",
    values: ["content", "equal"],
    default: "content",
    dataAttr: "layout",
  } satisfies PropDef<"content" | "equal">,
} as const;

type SegmentedControlRootInternalProps = GetPropDefTypes<
  typeof SegmentedControlRootPropDefs
>;

export { SegmentedControlRootPropDefs, SegmentedControlVariants };
export type { SegmentedControlRootInternalProps };
