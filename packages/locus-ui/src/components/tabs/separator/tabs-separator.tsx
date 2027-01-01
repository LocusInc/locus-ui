"use client";

import clsx from "clsx";
import type { ComponentProps } from "react";
import { Separator } from "../../separator";
import { useTabsContext } from "../tabs-context";

type TabsSeparatorProps = Omit<
  ComponentProps<typeof Separator>,
  "direction" | "decorative" | "variant"
>;

/** A decorative horizontal line between the tab list and its panels. */
function TabsSeparator({ className, ...props }: TabsSeparatorProps) {
  const { variant } = useTabsContext();

  return (
    <Separator
      {...props}
      className={clsx("tabs-separator", className)}
      variant={variant ? "solid" : undefined}
      decorative
    />
  );
}

TabsSeparator.displayName = "Tabs.Separator";

export { TabsSeparator };
export type { TabsSeparatorProps };
