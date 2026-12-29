import { TabsContent } from "./content/tabs-content";
import { TabsEndSlot } from "./end-slot/tabs-end-slot";
import { TabsList } from "./list/tabs-list";
import { TabsRoot } from "./root/tabs-root";
import { TabsSeparator } from "./separator/tabs-separator";
import { TabsTrigger } from "./trigger/tabs-trigger";

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Trigger: TabsTrigger,
  EndSlot: TabsEndSlot,
  Separator: TabsSeparator,
  Content: TabsContent,
};
