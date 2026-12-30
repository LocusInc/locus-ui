import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";
import { Sizes } from "../../../props/size.prop";

const DropdownVariants = ["solid", "outlined", "muted"] as const;

const DropdownRootPropsDefs = {
  /**
   * Sets the variant style inherited by dropdown content, items, and separators.
   */
  variant: {
    type: "enum",
    values: DropdownVariants,
  } satisfies PropDef<(typeof DropdownVariants)[number]>,

  /**
   * Sets the row height, text, and icon size for styled menu items.
   * Submenus inherit their parent’s size unless overridden. The top-level
   * default is "md". Trigger buttons and custom content size independently.
   *
   * @example size="sm"
   */
  size: {
    type: "enum | string",
    values: Sizes,
  } satisfies PropDef<(typeof Sizes)[number]>,

  /**
   * Controls the open state of the dropdown.
   *
   * When using an uncontrolled dropdown, use `defaultOpen` instead.
   */
  open: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /**
   * Sets the initial open state of an uncontrolled dropdown.
   */
  defaultOpen: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /**
   * Callback fired when the dropdown open state changes.
   */
  onOpenChange: {
    type: "function",
  } as FunctionPropDef<(open: boolean) => void>,
} as const;

type DropdownRootInternalProps = GetPropDefTypes<
  typeof DropdownRootPropsDefs
>;

export type { DropdownRootInternalProps };
export { DropdownRootPropsDefs, DropdownVariants };
