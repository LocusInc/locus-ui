"use client";

import * as React from "react";
import type { ColorProp, ShadowProps, SizeProp } from "../../props";
import type { SelectVariant } from "./root/select-root.props";
import type { SelectOption } from "./utils/select-options";
import type { useSelectKeyboard } from "./utils/use-select-keyboard";

export interface SelectContextValue extends ShadowProps, ColorProp, SizeProp {
  ariaProps: React.AriaAttributes;
  blur?: number;
  opacity?: number;
  value: string;
  displayValue: React.ReactNode;
  rootRef: React.RefObject<HTMLDivElement | null>;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  inside: boolean;
  variant?: SelectVariant;
  disabled: boolean;
  required: boolean;
  placeholder?: string;
  labelId?: string;
  triggerId: string;
  listId: string;
  options: Map<string, SelectOption>;
  keyboard: ReturnType<typeof useSelectKeyboard>;
}

export const SelectContext = React.createContext<SelectContextValue | null>(null);

export function useSelectContext() {
  const context = React.useContext(SelectContext);

  if (!context) {
    throw new Error("Select components must be used within a Select.Root");
  }

  return context;
}
