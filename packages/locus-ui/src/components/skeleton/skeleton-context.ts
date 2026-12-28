"use client";

import { createContext, useContext } from "react";

export const SkeletonContext = createContext<"composite" | "block" | null>(null);

export function useSkeleton() {
  return useContext(SkeletonContext);
}
