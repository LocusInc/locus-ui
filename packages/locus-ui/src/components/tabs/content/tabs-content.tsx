"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { PaddingPropDefs, PaddingProps } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { tabIds, useTabsContext } from "../tabs-context";
import { TabsContentInternalProps, TabsContentPropDefs } from "./tabs-content.props";

type TabsContentProps = TabsContentInternalProps &
  Required<Pick<TabsContentInternalProps, "value">> &
  PaddingProps &
  Omit<
    ComponentPropsWithoutRef<"div">,
    keyof TabsContentInternalProps | "id" | "role" | "hidden" | "aria-labelledby"
  >;

const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>((props, ref) => {
  const { id, value: current, keepMounted, variant } = useTabsContext();
  const {
    value,
    tabIndex,
    nativeProps,
    className,
    style,
    dataAttrs,
  } = getComponentProps(props, TabsContentPropDefs, PaddingPropDefs);
  const { triggerId, panelId } = tabIds(id, value);
  const active = current === value;

  return (
    <div
      {...nativeProps}
      {...dataAttrs}
      ref={ref}
      id={panelId}
      role="tabpanel"
      aria-labelledby={triggerId}
      hidden={!active}
      tabIndex={active ? tabIndex : -1}
      className={clsx("tabs-content", className)}
      style={style}
      data-variant={variant}
    >
      {(active || keepMounted) && nativeProps.children}
    </div>
  );
});

TabsContent.displayName = "Tabs.Content";

export { TabsContent };
export type { TabsContentProps };
