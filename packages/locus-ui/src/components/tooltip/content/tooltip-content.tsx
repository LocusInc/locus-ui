"use client";

import clsx from "clsx";
import { FC, HTMLAttributes, useContext } from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginProps,
  BlurPropDefs,
  OpacityPropDefs,
  BlurProps,
  OpacityProps,
  SizeProp,
} from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { TooltipContext } from "../tooltip-context";
import {
  TooltipContentInternalProps,
  TooltipContentPropsDefs,
} from "./tooltip-content.props";

interface AllTooltipContentProps
  extends TooltipContentInternalProps, ColorProp, MarginProps, BlurProps, OpacityProps, SizeProp {}

/**
 * A TooltipContent.
 */
type TooltipContentProps = AllTooltipContentProps &
  HTMLAttributes<HTMLDivElement>;

const TooltipContent: FC<TooltipContentProps> = (props) => {
  const context = useContext(TooltipContext);
  const { variant, color, blur, opacity, style, className, dataAttrs, ...rest } =
    getComponentProps(
      props,
      TooltipContentPropsDefs,
      ColorPropDef,
      BlurPropDefs,
      OpacityPropDefs,
    );

  const arrowSide =
    context?.side === "top"
      ? "bottom"
      : context?.side === "bottom"
        ? "top"
        : context?.side === "left"
          ? "right"
          : "left";

  return (
    <div
      data-variant={variant}
      data-side={context?.side}
      className={clsx("tooltip-content", className)}
      style={style}
      {...dataAttrs}
      {...rest}
    >
      {rest.children}
      <div className="tooltip-arrow" data-side={arrowSide} />
    </div>
  );
};
TooltipContent.displayName = "Tooltip.Content";

export { AllTooltipContentProps, TooltipContent, TooltipContentProps };
