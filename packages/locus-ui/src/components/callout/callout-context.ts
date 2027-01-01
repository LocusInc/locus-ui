"use client";

import { createContext, useContext } from "react";
import type { CalloutRootInternalProps } from "./root/callout-root.props";

interface CalloutContextValue extends Pick<CalloutRootInternalProps, "variant"> {
  dismiss: () => void;
}

const CalloutContext = createContext<CalloutContextValue | null>(null);

function useCalloutContext() {
  const context = useContext(CalloutContext);

  if (!context) {
    throw new Error("Callout controls must be used inside Callout.Root");
  }

  return context;
}

export { CalloutContext, useCalloutContext };
