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
import { PanelInternalProps, PanelPropsDefs } from "./panel.props";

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

type PanelProps = PanelInternalProps &
  PanelExternalProps &
  React.HTMLAttributes<HTMLDivElement>;

/**
 * A versatile container used to provide layout and styling capabilities.
 */
const Panel = React.forwardRef<HTMLDivElement, PanelProps>((props, ref) => {
  const { className, dataAttrs, children, color, blur, shadow, opacity, ...rest } = getComponentProps(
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

  return (
    <div
      ref={ref}
      className={clsx("panel", className)}
      {...dataAttrs}
      {...rest}
    >
      {children}
    </div>
  );
});
Panel.displayName = "Panel";

export { Panel };
