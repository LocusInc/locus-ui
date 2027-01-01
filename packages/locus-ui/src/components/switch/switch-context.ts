"use client";

import React from "react";
import type { ColorProp, SizeProp } from "../../props";

export interface SwitchContextValue extends ColorProp, SizeProp {
  inputId: string;
  checked: boolean;
  disabled?: boolean;
  readonly?: boolean;
  variant?: string;
}

export const SwitchContext = React.createContext<SwitchContextValue | null>(
  null,
);

export function useSwitchContext() {
  const context = React.useContext(SwitchContext);

  if (!context) {
    throw new Error("Switch components must be used within a Switch.Root");
  }

  return context;
}
