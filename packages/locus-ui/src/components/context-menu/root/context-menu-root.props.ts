import { GetPropDefTypes, PropDef } from "../../../props/prop-def";
import { DropdownRootPropsDefs, DropdownVariants } from "../../dropdown/root/dropdown-root.props";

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

  /** Controls whether the menu is open. */
  open: DropdownRootPropsDefs.open,

  /** Initial visibility when uncontrolled. */
  defaultOpen: DropdownRootPropsDefs.defaultOpen,

  /** Called when the menu requests a visibility change. */
  onOpenChange: DropdownRootPropsDefs.onOpenChange,
} as const;

type ContextMenuRootInternalProps = GetPropDefTypes<typeof ContextMenuRootPropDefs>;

export { ContextMenuRootPropDefs, ContextMenuVariants };
export type { ContextMenuRootInternalProps };
