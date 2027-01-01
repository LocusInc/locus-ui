import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { PaddingPropDefs, PaddingProps } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";

type TabsEndSlotProps = PaddingProps & ComponentPropsWithoutRef<"div">;

/** Keeps actions at the inline end of the tab row, outside the scrolling list. */
const TabsEndSlot = forwardRef<HTMLDivElement, TabsEndSlotProps>((props, ref) => {
  const { className, style, dataAttrs, nativeProps } = getComponentProps(
    props,
    PaddingPropDefs,
  );

  return (
    <div
      {...nativeProps}
      {...dataAttrs}
      ref={ref}
      className={clsx("tabs-end-slot", className)}
      style={style}
    />
  );
});

TabsEndSlot.displayName = "Tabs.EndSlot";

export { TabsEndSlot };
export type { TabsEndSlotProps };
