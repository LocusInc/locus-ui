"use client";

import { createContext, useContext } from "react";
import type { RadioContextValue } from "../radio/radio-context";
import type { RadioGroupRootInternalProps } from "./root/radio-group-root.props";

export interface RadioGroupContextValue
  extends Omit<RadioGroupRootInternalProps, "direction" | "variant" | "highContrast"> {
  name: string;
  form?: string;
  disabled?: boolean;
  appearance: Omit<RadioContextValue, "inputProps">;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

function useRadioGroupContext() {
  return useContext(RadioGroupContext);
}

export { RadioGroupContext, useRadioGroupContext };
