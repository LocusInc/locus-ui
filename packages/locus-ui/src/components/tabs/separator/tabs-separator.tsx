import clsx from "clsx";
import type { ComponentProps } from "react";
import { Separator } from "../../separator";

type TabsSeparatorProps = Omit<
  ComponentProps<typeof Separator>,
  "direction" | "decorative" | "variant"
>;

/** A decorative horizontal line between the tab list and its panels. */
function TabsSeparator({ className, ...props }: TabsSeparatorProps) {
  return (
    <Separator
      {...props}
      className={clsx("tabs-separator", className)}
      variant="solid"
      decorative
    />
  );
}
TabsSeparator.displayName = "Tabs.Separator";

export { TabsSeparator };
export type { TabsSeparatorProps };
