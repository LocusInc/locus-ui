"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, createContext, forwardRef, useState } from "react";
import { PaddingPropDefs, PaddingProps } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { useTabsContext } from "../tabs-context";
import { TabsListInternalProps, TabsListPropDefs } from "./tabs-list.props";
import { useTabVisibility } from "./use-tab-visibility";

type TabsListProps = TabsListInternalProps &
  PaddingProps &
  Omit<ComponentPropsWithoutRef<"div">, "role" | "aria-orientation">;

// A null value lets every enabled trigger participate in native tab order.
export const TabStopContext = createContext<string | null>(null);

const TabsList = forwardRef<HTMLDivElement, TabsListProps>((props, ref) => {
  const { value, activationMode, select } = useTabsContext();
  const { className, style, dataAttrs, nativeProps, tabNavigation } =
    getComponentProps(props, TabsListPropDefs, PaddingPropDefs);
  const [focused, setFocused] = useState<string | null>(null);
  const listRef = useTabVisibility(ref, props.children, focused ?? value);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    nativeProps.onKeyDown?.(event);

    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    const list = event.currentTarget;
    const buttons = Array.from(
      list.querySelectorAll<HTMLButtonElement>(':scope > [role="tab"]:enabled'),
    );
    const index = buttons.indexOf(event.target as HTMLButtonElement);

    if (index < 0) {
      return;
    }

    let next: number;

    switch (event.key) {
      case " ":
        // Native buttons also synthesize a click on Space. Activate only on Enter.
        event.preventDefault();

        return;
      case "Home":
        next = 0;
        break;
      case "End":
        next = buttons.length - 1;
        break;
      case "ArrowLeft":
      case "ArrowRight": {
        const rtl = getComputedStyle(list).direction === "rtl";
        const step = (event.key === "ArrowRight") !== rtl ? 1 : -1;

        next = (index + step + buttons.length) % buttons.length;
        break;
      }

      default:
        return;
    }

    event.preventDefault();
    const target = buttons[next];

    target.focus({ preventScroll: true });

    if (activationMode === "automatic") {
      select(target.value);
    }
  }

  function handleFocus(event: React.FocusEvent<HTMLDivElement>) {
    nativeProps.onFocus?.(event);

    if (event.target instanceof HTMLButtonElement) {
      setFocused(event.target.value);
    }
  }

  function handleBlur(event: React.FocusEvent<HTMLDivElement>) {
    nativeProps.onBlur?.(event);

    if (!event.currentTarget.contains(event.relatedTarget)) {
      setFocused(null);
    }
  }

  return (
    <TabStopContext.Provider value={tabNavigation ? null : (focused ?? value ?? null)}>
      <div
        {...nativeProps}
        {...dataAttrs}
        ref={listRef}
        role="tablist"
        aria-orientation="horizontal"
        className={clsx("tabs-list", className)}
        style={style}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
    </TabStopContext.Provider>
  );
});

TabsList.displayName = "Tabs.List";

export { TabsList };
export type { TabsListProps };
