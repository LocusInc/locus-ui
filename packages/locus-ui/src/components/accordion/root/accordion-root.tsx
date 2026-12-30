"use client";

import clsx from "clsx";
import { FC, HTMLAttributes, ReactElement, useMemo } from "react";
import {
  BlurPropDefs,
  BlurProps,
  ColorProp,
  ColorPropDef,
  OpacityPropDefs,
  OpacityProps,
  ShadowPropDefs,
  ShadowProps,
  SizeProp,
  SizePropDef,
} from "../../../props";
import {
  filterChildren,
  WithStrictChildren,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { useControllableState } from "../../../utils/use-controllable-state";
import { AccordionContext } from "../accordion-context";
import { AccordionItem, AccordionItemProps } from "../item/accordion-item";
import {
  AccordionRootInternalProps,
  AccordionRootPropsDefs,
} from "./accordion-root.props";

interface AllAccordionRootProps
  extends
    AccordionRootInternalProps,
    ColorProp,
    BlurProps,
    ShadowProps,
    OpacityProps,
    SizeProp {
  /** @deprecated Use opacity instead. Opacity is 100 minus transparency. */
  transparency?: number;
}

const ALLOWED_CHILDREN = [AccordionItem.displayName!];

/**
 * A versatile Accordion component, managing state, context, and styling.
 */
type AccordionRootProps = AllAccordionRootProps &
  WithStrictChildren<
    Omit<HTMLAttributes<HTMLDivElement>, "color">,
    AccordionItemProps
  >;

const AccordionRoot: FC<AccordionRootProps> = (props) => {
  const { transparency, ...rootProps } = props;
  const fillOpacity =
    rootProps.opacity ??
    (typeof transparency === "number" && Number.isFinite(transparency)
      ? 100 - transparency
      : undefined);
  const {
    variant,
    color,
    blur,
    shadow,
    opacity,
    headingLevel = 3,
    multiple,
    size,
    value: propValue,
    onValueChange,
    className,
    dataAttrs,
    style,
    ...rest
  } = getComponentProps(
    { ...rootProps, opacity: fillOpacity },
    AccordionRootPropsDefs,
    BlurPropDefs,
    ShadowPropDefs,
    OpacityPropDefs,
    ColorPropDef,
    SizePropDef,
  );

  const validChildren = filterChildren(props.children, ALLOWED_CHILDREN, {
    parentDisplayName: AccordionRoot.displayName,
  }) as ReactElement<AccordionItemProps>[];

  const items = validChildren.map((child, index) => ({
    child,
    id: child.props.value ?? String(index),
  }));
  const initial = items
    .filter(({ child }) => child.props.open)
    .map(({ id }) => id);

  const [value, setValue] = useControllableState({
    value: propValue,
    defaultValue: multiple && initial.length ? initial : (initial[0] ?? null),
    onChange: onValueChange,
  });

  const contextValue = useMemo(
    () => ({ variant, multiple, value, setValue, headingLevel }),
    [variant, multiple, value, setValue, headingLevel],
  );

  return (
    <AccordionContext.Provider value={contextValue}>
      <div
        className={clsx("accordion-root", className)}
        style={style}
        {...dataAttrs}
        {...rest}
      >
        {items.map(({ child, id }) => (
          <AccordionItem key={child.key} {...child.props} value={id} />
        ))}
      </div>
    </AccordionContext.Provider>
  );
};

AccordionRoot.displayName = "Accordion";

export type { AccordionRootProps, AllAccordionRootProps };
export { AccordionRoot };
