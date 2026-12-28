import clsx from "clsx";
import * as React from "react";
import {
  MarginPropDefs,
  MarginProps,
  PaddingPropDefs,
  PaddingProps,
  RadiusPropDefs,
  RadiusProps,
  RoundnessProp,
  RoundnessPropDef,
  SpacingProp,
  SpacingPropDef,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { BoxElement, BoxInternalProps, BoxPropsDefs } from "./box.props";

interface BoxExternalProps
  extends MarginProps,
    PaddingProps,
    SpacingProp,
    RadiusProps,
    RoundnessProp {}

type BoxProps<T extends BoxElement = "div"> = Omit<BoxInternalProps, "as"> &
  BoxExternalProps & { as?: T } & Omit<
    React.ComponentPropsWithoutRef<T>,
    keyof BoxInternalProps | keyof BoxExternalProps
  >;

type BoxComponent = <T extends BoxElement = "div">(
  props: BoxProps<T> & { ref?: React.ComponentPropsWithRef<T>["ref"] },
) => React.ReactElement | null;

/** A layout container with native HTML semantics. */
const BoxComponent = React.forwardRef<HTMLElement, BoxProps<BoxElement>>(
  (props, ref) => {
    const { as, className, dataAttrs, nativeProps, style } = getComponentProps(
      props,
      BoxPropsDefs,
      MarginPropDefs,
      PaddingPropDefs,
      SpacingPropDef,
      RadiusPropDefs,
      RoundnessPropDef,
    );

    return React.createElement(as ?? "div", {
      ...nativeProps,
      ...dataAttrs,
      ref,
      className: clsx("lcs-box", className),
      style,
    });
  },
);
BoxComponent.displayName = "Box";

export const Box = BoxComponent as BoxComponent;
