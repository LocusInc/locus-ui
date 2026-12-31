import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";

const ProgressBarVariants = ["solid", "outlined", "muted"] as const;

const ProgressBarRootPropsDefs = {
  /**
   * Sets the variant style of the progress bar ("solid", "outlined", or "muted").
   */
  variant: {
    type: "enum",
    values: ProgressBarVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof ProgressBarVariants)[number]>,

  /**
   * Completion from 0 to 1 when no fills are provided. With fills, the root
   * reports the sum of non-decorative segments. Use null to override all
   * fills and show indeterminate progress.
   */
  value: {
    type: "number",
    nullable: true,
  } satisfies PropDef<number>,

  /** Describe the reported completion fraction for assistive technology. */
  getValueText: {
    type: "function",
  } satisfies FunctionPropDef<(value: number) => string> as FunctionPropDef<
    (value: number) => string
  >,
} as const;

type ProgressBarRootInternalProps = GetPropDefTypes<
  typeof ProgressBarRootPropsDefs
>;

export type { ProgressBarRootInternalProps };
export { ProgressBarRootPropsDefs, ProgressBarVariants };
