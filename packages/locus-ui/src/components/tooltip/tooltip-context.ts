"use client";

import { createContext, useContext } from "react";
import type { useTooltip } from "./root/use-tooltip";

export interface TooltipContextValue extends ReturnType<typeof useTooltip> {
  side: "top" | "right" | "bottom" | "left";
  contentId?: string;
}

export const TooltipContext = createContext<TooltipContextValue | null>(null);

export function useTooltipContext() {
  const context = useContext(TooltipContext);

  if (!context) {
    throw new Error("Tooltip components must be used within a Tooltip.Root");
  }

  return context;
}
