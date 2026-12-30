import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";

const SliderVariants = ["solid", "outlined", "muted"] as const;

const SliderRootPropsDefs = {
  /**
   * Sets the slider variant ("solid", "outlined", or "muted").
   */
  variant: {
    type: "enum",
    values: SliderVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof SliderVariants)[number]>,

  /**
   * Sets the minimum value of the slider.
   * @default 0
   */
  min: {
    type: "number",
  } satisfies PropDef<number>,

  /**
   * Sets the maximum value of the slider.
   * @default 100
   */
  max: {
    type: "number",
  } satisfies PropDef<number>,

  /**
   * Sets the increment between values, starting at `min`.
   * @default 1
   */
  step: {
    type: "number",
  } satisfies PropDef<number>,

  /**
   * Sets the current value of a controlled slider.
   *
   * For an uncontrolled slider, use `defaultValue` instead.
   */
  value: {
    type: "number",
  } satisfies PropDef<number>,

  /**
   * Sets the initial value of an uncontrolled slider.
   * @default min
   */
  defaultValue: {
    type: "number",
  } satisfies PropDef<number>,

  /**
   * Disables the slider and excludes its value from form submission.
   * @default undefined
   */
  disabled: {
    type: "boolean",
    dataAttr: "disabled",
  } satisfies PropDef<boolean>,

  /**
   * Prevents changes while keeping the slider focusable.
   * @default undefined
   */
  readonly: {
    type: "boolean",
    dataAttr: "readonly",
  } satisfies PropDef<boolean>,

  /** Formats the current value for assistive technology. */
  getValueText: {
    type: "function",
  } satisfies FunctionPropDef<(value: number) => string> as FunctionPropDef<
    (value: number) => string
  >,

  /**
   * Called when the user changes the slider value.
   *
   * @param value - The new slider value.
   */
  onValueChange: {
    type: "function",
  } satisfies FunctionPropDef<(value: number) => void> as FunctionPropDef<
    (value: number) => void
  >,
} as const;

type SliderRootInternalProps = GetPropDefTypes<typeof SliderRootPropsDefs>;

export type { SliderRootInternalProps };
export { SliderRootPropsDefs, SliderVariants };
