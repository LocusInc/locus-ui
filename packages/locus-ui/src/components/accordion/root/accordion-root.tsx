"use client";

import clsx from "clsx";
import { FC, HTMLAttributes, ReactElement, useMemo, useRef } from "react";
import {
  ColorProp,
  ColorPropDef,
  BlurPropDefs,
  ShadowPropDefs,
  OpacityPropDefs,
  BlurProps,
  ShadowProps,
  OpacityProps,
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
  extends AccordionRootInternalProps, ColorProp, BlurProps, ShadowProps, OpacityProps, SizeProp {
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

  const [value, setValue] = useControllableState({
    value: propValue,
    defaultValue: propValue ?? null,
    onChange: onValueChange,
  });

  const validChildren = filterChildren(props.children, ALLOWED_CHILDREN, {
    parentDisplayName: AccordionRoot.displayName,
  }) as ReactElement<{ value?: string; children?: React.ReactNode }>[];

  const itemsRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const itemValues = useRef<string[]>([]);

  const contextValue = useMemo(
    () => ({
      variant,
      multiple,
      value,
      setValue,
      onValueChange,
      itemsRef,
      itemValues,
    }),
    [variant, multiple, value, setValue, onValueChange],
  );

  return (
    <AccordionContext.Provider value={contextValue}>
      <div
        className={clsx("accordion-root", className)}
        style={style}
        {...dataAttrs}
        {...rest}
      >
        {validChildren.map((child, index) => (
          <AccordionItem
            key={index}
            value={child.props.value ?? String(index)}
            {...child.props}
          >
            {child.props.children}
          </AccordionItem>
        ))}
      </div>
    </AccordionContext.Provider>
  );
};

AccordionRoot.displayName = "Accordion";

export { AccordionRoot, AccordionRootProps, AllAccordionRootProps };
