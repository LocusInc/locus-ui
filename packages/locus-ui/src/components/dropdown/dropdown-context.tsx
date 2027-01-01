"use client";

import * as React from "react";
import type { SizeProp } from "../../props";

/**
 * Controls whether dropdown content behaves like a keyboard-navigable menu or
 * arbitrary custom overlay content.
 */
export type DropdownContentMode = "menu" | "custom";

/**
 * Visual variants shared by dropdown roots and content.
 */
export type DropdownVariant = "solid" | "outlined" | "muted";

/**
 * Internal dropdown state shared between Root, Trigger, Content, Item, and
 * Separator.
 */
export interface DropdownContextValue extends SizeProp {
  treeId: string;
  variant?: DropdownVariant;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  close: () => void;
  closeTree: (restoreFocus?: boolean) => void;
  parentDropdown?: DropdownContextValue | null;
  triggerRef: React.RefObject<HTMLElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  mode: DropdownContentMode;
  triggerId: string;
  contentId: string;
  initialFocus: React.RefObject<"first" | "last">;
  activeId: string | null;
  setActiveId: (id: string) => void;
}

export const DropdownContext =
  React.createContext<DropdownContextValue | null>(null);

/**
 * Returns the nearest dropdown context, throwing when a dropdown part is used
 * outside of Dropdown.Root.
 */
export function useDropdownContext() {
  const context = React.useContext(DropdownContext);

  if (!context) {
    throw new Error("Dropdown components must be used within a Dropdown.Root");
  }

  return context;
}

/**
 * Returns the nearest dropdown context when one exists. Used to connect nested
 * dropdowns to their parent dropdown tree.
 */
export function useOptionalDropdownContext() {
  return React.useContext(DropdownContext);
}
