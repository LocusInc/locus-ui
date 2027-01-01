"use client";

import { createContext, useContext } from "react";
import type { SegmentedControlRootInternalProps } from "./root/segmented-control-root.props";

interface SegmentedControlContextValue
  extends Pick<
    SegmentedControlRootInternalProps,
    "value" | "defaultValue" | "onValueChange" | "required" | "variant"
  > {
  name: string;
  form?: string;
  disabled?: boolean;
}

const SegmentedControlContext = createContext<SegmentedControlContextValue | null>(null);

function useSegmentedControlContext() {
  const context = useContext(SegmentedControlContext);

  if (!context) {
    throw new Error("SegmentedControl.Item must be used inside SegmentedControl.Root");
  }

  return context;
}

export { SegmentedControlContext, useSegmentedControlContext };
