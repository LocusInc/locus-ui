"use client";

import React from "react";
import type { ColorProp, SizeProp } from "../../props";

export interface CheckboxContextValue extends ColorProp, SizeProp {
  inputId: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  inputProps: React.InputHTMLAttributes<HTMLInputElement>;
  checked: boolean;
  blur?: number;
  opacity?: number;
  disabled?: boolean;
  readonly?: boolean;
  indeterminate: boolean;
  variant?: string;
  highContrast?: boolean;
}

export const CheckboxContext = React.createContext<CheckboxContextValue | null>(
  null,
);

export function useCheckboxContext() {
  const context = React.useContext(CheckboxContext);

  if (!context) {
    throw new Error("Checkbox components must be used within a Checkbox.Root");
  }

  return context;
}
