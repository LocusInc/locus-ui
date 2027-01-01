"use client";

import { createContext, useContext } from "react";

export type MenuOffset = { x: number; y: number };

interface ContextMenuPosition {
  offset: MenuOffset | null;
  setOffset: (offset: MenuOffset | null) => void;
}

export const ContextMenuContext = createContext<ContextMenuPosition | null>(null);

export function useContextMenuPosition() {
  const position = useContext(ContextMenuContext);

  if (!position) {
    throw new Error("ContextMenu parts must be inside ContextMenu.Root.");
  }

  return position;
}
