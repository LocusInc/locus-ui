import clsx from "clsx";
import * as React from "react";
import {
  MarginPropDefs,
  MarginProps,
  PaddingPropDefs,
  PaddingProps,
  SpacingProp,
  SpacingPropDef,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { FlexElement, FlexInternalProps, FlexPropsDefs } from "./flex.props";

interface FlexExternalProps extends MarginProps, PaddingProps, SpacingProp {}

type FlexProps<T extends FlexElement = "div"> = Omit<FlexInternalProps, "as"> &
  FlexExternalProps & { as?: T } & Omit<
    React.ComponentPropsWithoutRef<T>,
    keyof FlexInternalProps | keyof FlexExternalProps
  >;

type FlexComponent = <T extends FlexElement = "div">(
  props: FlexProps<T> & { ref?: React.ComponentPropsWithRef<T>["ref"] },
) => React.ReactElement | null;

/** A flex layout container with native HTML semantics. */
const FlexComponent = React.forwardRef<HTMLElement, FlexProps<FlexElement>>(
  (props, ref) => {
    const { as, className, dataAttrs, nativeProps, style } = getComponentProps(
      props,
      FlexPropsDefs,
      MarginPropDefs,
      PaddingPropDefs,
      SpacingPropDef,
    );

    return React.createElement(as ?? "div", {
      ...nativeProps,
      ...dataAttrs,
      ref,
      className: clsx("flex", className),
      style,
    });
  },
);

FlexComponent.displayName = "Flex";

export const Flex = FlexComponent as FlexComponent;
