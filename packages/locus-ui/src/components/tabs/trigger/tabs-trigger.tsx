"use client";

import clsx from "clsx";
import { MouseEvent, ComponentPropsWithoutRef, forwardRef, useContext } from "react";
import { RadiusPropDefs, RadiusProps } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { TabStopContext } from "../list/tabs-list";
import { tabIds, useTabsContext } from "../tabs-context";
import { TabsTriggerInternalProps, TabsTriggerPropDefs } from "./tabs-trigger.props";

type TabsTriggerProps = TabsTriggerInternalProps &
  Required<Pick<TabsTriggerInternalProps, "value">> &
  RadiusProps &
  Omit<
    ComponentPropsWithoutRef<"button">,
    keyof TabsTriggerInternalProps | "type" | "role" | "id" | "tabIndex" | "aria-selected" | "aria-controls"
  >;

const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>((props, ref) => {
  const { id, value: current, select, variant } = useTabsContext();
  const tabStop = useContext(TabStopContext);
  const { value, count, icon, disabled, className, style, nativeProps, dataAttrs } =
    getComponentProps(props, TabsTriggerPropDefs, RadiusPropDefs);
  const { triggerId, panelId } = tabIds(id, value);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    nativeProps.onClick?.(event);

    if (!event.defaultPrevented) {
      select(value);
    }
  }

  return (
    <button
      {...nativeProps}
      {...dataAttrs}
      ref={ref}
      id={triggerId}
      role="tab"
      type="button"
      value={value}
      disabled={disabled}
      aria-selected={value === current}
      aria-controls={panelId}
      tabIndex={!disabled && (tabStop === null || tabStop === value) ? 0 : -1}
      data-skeleton="block"
      data-variant={variant}
      className={clsx("tabs-trigger", className)}
      style={style}
      onClick={handleClick}
    >
      {icon != null && <span className="tabs-icon" aria-hidden="true">{icon}</span>}
      <span className="tabs-label">{nativeProps.children}</span>
      {count != null && <span className="tabs-count">{count}</span>}
    </button>
  );
});

TabsTrigger.displayName = "Tabs.Trigger";

export { TabsTrigger };
export type { TabsTriggerProps };
