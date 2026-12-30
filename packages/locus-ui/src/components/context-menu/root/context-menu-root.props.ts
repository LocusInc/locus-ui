import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";
import { Sizes } from "../../../props/size.prop";
import { DropdownVariants } from "../../dropdown/root/dropdown-root.props";

const ContextMenuVariants = DropdownVariants;

const ContextMenuRootPropDefs = {
  /**
   * Sets the variant style of the context menu ("solid", "outlined", or "muted").
   * Omit for unstyled menu content.
   */
  variant: {
    type: "enum",
    values: ContextMenuVariants,
  } satisfies PropDef<(typeof ContextMenuVariants)[number]>,

  /**
   * Sets the row height, text, and icon size for styled menu items.
   * The default is "md". The context menu target keeps its own dimensions.
   *
   * @example size="sm"
   */
  size: {
    type: "enum | string",
    values: Sizes,
  } satisfies PropDef<(typeof Sizes)[number]>,

  /** Controls whether the context menu is open. */
  open: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /** Sets the initial open state of an uncontrolled context menu. */
  defaultOpen: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /** Called when the context menu requests a change to its open state. */
  onOpenChange: {
    type: "function",
  } as FunctionPropDef<(open: boolean) => void>,
} as const;

type ContextMenuRootInternalProps = GetPropDefTypes<typeof ContextMenuRootPropDefs>;

export { ContextMenuRootPropDefs, ContextMenuVariants };
export type { ContextMenuRootInternalProps };
