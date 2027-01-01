import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import {
  MarginPropDefs,
  MarginProps,
  OpacityPropDefs,
  OpacityProps,
  RadiusPropDefs,
  RadiusProps,
  ShadowPropDefs,
  ShadowProps,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { AspectRatioInternalProps, AspectRatioPropsDefs } from "./aspect-ratio.props";

type AspectRatioProps = AspectRatioInternalProps &
  MarginProps & OpacityProps & RadiusProps & ShadowProps &
  ComponentPropsWithoutRef<"div">;

/** Reserves a proportional frame for media or layout content. */
const AspectRatio = forwardRef<HTMLDivElement, AspectRatioProps>((props, ref) => {
  const { className, dataAttrs, nativeProps, style } = getComponentProps(
    props,
    AspectRatioPropsDefs,
    MarginPropDefs,
    OpacityPropDefs,
    RadiusPropDefs,
    ShadowPropDefs,
  );

  return (
    <div
      {...nativeProps}
      {...dataAttrs}
      ref={ref}
      className={clsx("lcs-aspect-ratio", className)}
      style={style}
    />
  );
});

AspectRatio.displayName = "AspectRatio";

export { AspectRatio };
export type { AspectRatioProps };
