"use client";

import { createContext, useContext } from "react";
import type { CheckboxRootProps } from "../checkbox/root/checkbox-root";

export type CheckBoxGroupAppearance = Pick<
  CheckboxRootProps,
  "variant" | "highContrast" | "size" | "color" | "blur" | "opacity" | "shadow"
>;

export interface CheckBoxGroupContextValue {
  name?: string;
  form?: string;
  disabled?: boolean;
  readonly?: boolean;
  appearance: CheckBoxGroupAppearance;
  value: readonly string[];
  onCheckedChange: (option: string, checked: boolean) => void;
}

const CheckBoxGroupContext = createContext<CheckBoxGroupContextValue | null>(null);

function useCheckBoxGroupContext() {
  return useContext(CheckBoxGroupContext);
}

export { CheckBoxGroupContext, useCheckBoxGroupContext };
