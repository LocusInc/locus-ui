"use client";

import clsx from "clsx";
import {
  Children,
  ComponentPropsWithoutRef,
  forwardRef,
  isValidElement,
  ReactElement,
  useId,
} from "react";
import {
  BlurPropDefs,
  BlurProps,
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  OpacityPropDefs,
  OpacityProps,
  ShadowPropDefs,
  ShadowProps,
  SizeProp,
  SizePropDef,
} from "../../../props";
import { matchesComponent } from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { useControllableState } from "../../../utils/use-controllable-state";
import { TabsList, TabsListProps } from "../list/tabs-list";
import { TabsContext } from "../tabs-context";
import type { TabsTriggerProps } from "../trigger/tabs-trigger";
import { TabsRootInternalProps, TabsRootPropDefs } from "./tabs-root.props";

type TabsRootProps = TabsRootInternalProps &
  ColorProp & MarginProps & SizeProp & BlurProps & OpacityProps & ShadowProps &
  Omit<ComponentPropsWithoutRef<"div">, "color" | "defaultValue">;

const TabsRoot = forwardRef<HTMLDivElement, TabsRootProps>((props, ref) => {
  const {
    variant,
    activationMode,
    keepMounted = TabsRootPropDefs.keepMounted.default,
    value,
    defaultValue,
    onValueChange,
    className,
    style,
    nativeProps,
    dataAttrs,
  } = getComponentProps(
    props,
    TabsRootPropDefs,
    ColorPropDef,
    MarginPropDefs,
    SizePropDef,
    BlurPropDefs,
    OpacityPropDefs,
    ShadowPropDefs,
  );

  const id = useId();

  // Resolve the first enabled tab during rendering so the initial HTML has a panel.
  const list = Children.toArray(props.children).find(
    (child): child is ReactElement<TabsListProps> =>
      isValidElement<TabsListProps>(child) && matchesComponent(child.type, TabsList),
  );
  const enabled = Children.toArray(list?.props.children)
    .filter(
      (child): child is ReactElement<TabsTriggerProps> =>
        isValidElement<TabsTriggerProps>(child) &&
        !child.props.disabled &&
        child.props.value != null,
    )
    .map((child) => child.props.value);

  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue: defaultValue ?? enabled[0] ?? "",
    onChange: onValueChange,
  });

  const selected = enabled.includes(current) ? current : enabled[0];

  function select(next: string) {
    if (next !== selected) {
      setCurrent(next);
    }
  }

  return (
    <TabsContext.Provider
      value={{ id, value: selected, select, variant, activationMode, keepMounted }}
    >
      <div
        {...nativeProps}
        {...dataAttrs}
        ref={ref}
        className={clsx("tabs-root", className)}
        style={style}
      />
    </TabsContext.Provider>
  );
});

TabsRoot.displayName = "Tabs.Root";

export { TabsRoot };
export type { TabsRootProps };
