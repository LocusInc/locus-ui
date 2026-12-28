import clsx from "clsx";
import * as React from "react";
import {
  BlurPropDefs,
  ShadowPropDefs,
  ShadowProps,
  withBlurLength,
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  OpacityPropDefs,
  OpacityProps,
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
import { PanelElement, PanelInternalProps, PanelPropsDefs } from "./panel.props";

interface PanelExternalProps
  extends
    ShadowProps,
    MarginProps,
    OpacityProps,
    PaddingProps,
    SpacingProp,
    RadiusProps,
    RoundnessProp,
    ColorProp {
  blur?: number | string;
}

type PanelProps<T extends PanelElement = "div"> = Omit<PanelInternalProps, "as"> &
  PanelExternalProps & { as?: T } & Omit<
    React.ComponentPropsWithoutRef<T>,
    keyof PanelInternalProps | keyof PanelExternalProps
  >;

type PanelComponent = <T extends PanelElement = "div">(
  props: PanelProps<T> & { ref?: React.ComponentPropsWithRef<T>["ref"] },
) => React.ReactElement | null;

/** A container with optional styling and native HTML semantics. */
const PanelComponent = React.forwardRef<HTMLElement, PanelProps<PanelElement>>(
  (props, ref) => {
    const { as, className, dataAttrs, nativeProps, style } = getComponentProps(
      withBlurLength(props),
      BlurPropDefs,
      ShadowPropDefs,
      PanelPropsDefs,
      MarginPropDefs,
      OpacityPropDefs,
      PaddingPropDefs,
      SpacingPropDef,
      RadiusPropDefs,
      RoundnessPropDef,
      ColorPropDef,
    );

    return React.createElement(as ?? "div", {
      ...nativeProps,
      ...dataAttrs,
      ref,
      className: clsx("panel", className),
      style,
    });
  },
);
PanelComponent.displayName = "Panel";

export const Panel = PanelComponent as PanelComponent;
