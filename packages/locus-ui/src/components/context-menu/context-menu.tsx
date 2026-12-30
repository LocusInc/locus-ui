import { DropdownItem } from "../dropdown/item/dropdown-item";
import { DropdownSeparator } from "../dropdown/separator/dropdown-separator";
import { ContextMenuContent } from "./content/context-menu-content";
import { ContextMenuRoot } from "./root/context-menu-root";
import { ContextMenuTrigger } from "./trigger/context-menu-trigger";

export const ContextMenu = {
  Root: ContextMenuRoot,
  Trigger: ContextMenuTrigger,
  Content: ContextMenuContent,
  Item: DropdownItem,
  Separator: DropdownSeparator,
};
