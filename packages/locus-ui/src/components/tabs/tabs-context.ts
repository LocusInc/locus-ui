"use client";

import { createContext, useContext } from "react";
import type { TabsRootInternalProps } from "./root/tabs-root.props";

interface TabsContextValue extends Pick<TabsRootInternalProps, "variant" | "activationMode"> {
  id: string;
  value?: string;
  select: (value: string) => void;
  keepMounted: boolean;
}

export const TabsContext = createContext<TabsContextValue | null>(null);

export function useTabsContext() {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("Tabs components must be used inside Tabs.Root");
  }

  return context;
}

export function tabIds(id: string, value: string) {
  const suffix = encodeURIComponent(value);

  return {
    triggerId: `${id}-tab-${suffix}`,
    panelId: `${id}-panel-${suffix}`,
  };
}
