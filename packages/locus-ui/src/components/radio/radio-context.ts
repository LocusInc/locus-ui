"use client";

import React from "react";
import type {
  BlurProps,
  ColorProp,
  OpacityProps,
  ShadowProps,
  SizeProp,
} from "../../props";
import type { RadioRootInternalProps } from "./root/radio-root.props";

export interface RadioContextValue
  extends
    Pick<RadioRootInternalProps, "variant" | "highContrast">,
    BlurProps,
    ColorProp,
    OpacityProps,
    ShadowProps,
    SizeProp {
  inputProps: React.ComponentPropsWithRef<"input">;
}

export const RadioContext = React.createContext<RadioContextValue | null>(
  null,
);

export function useRadioContext() {
  const context = React.useContext(RadioContext);
  if (!context) {
    throw new Error("Radio components must be used within a Radio");
  }

  return context;
}
