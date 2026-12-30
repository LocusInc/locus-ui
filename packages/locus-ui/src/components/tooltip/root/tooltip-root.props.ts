import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";

const TooltipVariants = ["solid", "outlined", "muted"] as const;
const TooltipSides = ["top", "right", "bottom", "left"] as const;

const TooltipRootPropsDefs = {
  /**
   * The side of the anchor element to position the portal content on.
   *
   * @default "bottom"
   */
  side: {
    type: "enum",
    values: TooltipSides,
    default: "bottom",
  } satisfies PropDef<(typeof TooltipSides)[number]>,

  /**
   * Sets the delay time (in milliseconds) before the tooltip appears on hover.
   *
   * @default 300ms
   */
  delay: {
    type: "number",
    default: 300,
  } satisfies PropDef<number>,

  /** Wait before closing when the pointer leaves the trigger or content. */
  closeDelay: {
    type: "number",
    default: 100,
  } satisfies PropDef<number>,

  /** Show the tooltip immediately on keyboard focus. */
  openOnFocus: {
    type: "boolean",
    default: true,
  } satisfies PropDef<boolean>,

  /** Control visibility from the parent. */
  open: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /** Initial visibility for an uncontrolled tooltip. */
  defaultOpen: {
    type: "boolean",
    default: false,
  } satisfies PropDef<boolean>,

  /** Called when an interaction requests a change in visibility. */
  onOpenChange: {
    type: "function",
  } satisfies FunctionPropDef<(open: boolean) => void> as FunctionPropDef<
    (open: boolean) => void
  >,

  /**
   * Sets whether the tooltip should be opened on hover.
   *
   * @default true
   */
  openOnHover: {
    type: "boolean",
    default: true,
  } satisfies PropDef<boolean>,

  /**
   * Sets whether the tooltip should be opened on click.
   *
   * @default false
   */
  openOnClick: {
    type: "boolean",
    default: false,
  } satisfies PropDef<boolean>,
} as const;

type TooltipRootInternalProps = GetPropDefTypes<typeof TooltipRootPropsDefs>;

export type { TooltipRootInternalProps };
export { TooltipRootPropsDefs, TooltipVariants };
