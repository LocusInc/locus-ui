"use client";

import { Children, isValidElement, ReactNode, useState } from "react";
import { matchesComponent } from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { MenuProvider } from "../../dropdown/menu-provider";
import { ContextMenuContent } from "../content/context-menu-content";
import { ContextMenuContext, MenuOffset } from "../context-menu-context";
import { ContextMenuTrigger } from "../trigger/context-menu-trigger";
import { ContextMenuRootInternalProps, ContextMenuRootPropDefs } from "./context-menu-root.props";

type ContextMenuRootProps = ContextMenuRootInternalProps & { children: ReactNode };

function ContextMenuRoot(props: ContextMenuRootProps) {
  const { open, defaultOpen, onOpenChange, variant, size, children } =
    getComponentProps(props, ContextMenuRootPropDefs);
  const [offset, setOffset] = useState<MenuOffset | null>(null);
  const parts = Children.toArray(children).filter(isValidElement<{ id?: string }>);
  const trigger = parts.find((part) => matchesComponent(part.type, ContextMenuTrigger));
  const content = parts.find((part) => matchesComponent(part.type, ContextMenuContent));

  return (
    <ContextMenuContext.Provider value={{ offset, setOffset }}>
      <MenuProvider
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        variant={variant}
        size={size}
        triggerId={trigger?.props.id}
        contentId={content?.props.id}
      >
        {children}
      </MenuProvider>
    </ContextMenuContext.Provider>
  );
}

ContextMenuRoot.displayName = "ContextMenu.Root";

export { ContextMenuRoot };
export type { ContextMenuRootProps };
