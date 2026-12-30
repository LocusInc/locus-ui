"use client";

import clsx from "clsx";
import { FC, HTMLAttributes, PointerEvent } from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginProps,
  BlurPropDefs,
  ShadowPropDefs,
  OpacityPropDefs,
  BlurProps,
  ShadowProps,
  OpacityProps,
  SizeProp,
} from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { useTooltipContext } from "../tooltip-context";
import {
  TooltipContentInternalProps,
  TooltipContentPropsDefs,
} from "./tooltip-content.props";

interface AllTooltipContentProps
  extends
    TooltipContentInternalProps,
    ColorProp,
    MarginProps,
    BlurProps,
    ShadowProps,
    OpacityProps,
    SizeProp {}

/**
 * Descriptive, non-interactive content associated with the trigger.
 */
type TooltipContentProps = AllTooltipContentProps &
  HTMLAttributes<HTMLDivElement>;

const TooltipContent: FC<TooltipContentProps> = (props) => {
  const context = useTooltipContext();
  const {
    variant,
    color,
    blur,
    shadow,
    opacity,
    style,
    className,
    dataAttrs,
    onPointerEnter,
    onPointerLeave,
    ...rest
  } = getComponentProps(
    props,
    TooltipContentPropsDefs,
    ColorPropDef,
    BlurPropDefs,
    ShadowPropDefs,
    OpacityPropDefs,
  );

  const arrowSide =
    context.side === "top"
      ? "bottom"
      : context.side === "bottom"
        ? "top"
        : context.side === "left"
          ? "right"
          : "left";

  function handlePointerEnter(event: PointerEvent<HTMLDivElement>) {
    onPointerEnter?.(event);
    if (!event.defaultPrevented && event.pointerType !== "touch") {
      context.enter();
    }
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    onPointerLeave?.(event);
    if (!event.defaultPrevented && event.pointerType !== "touch") {
      context.leave();
    }
  }

  return (
    <div
      data-variant={variant}
      data-side={context.side}
      className={clsx("tooltip-content", className)}
      style={style}
      {...dataAttrs}
      {...rest}
      ref={context.contentRef}
      id={context.contentId}
      role="tooltip"
      hidden={!context.open}
      tabIndex={undefined}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {rest.children}
      <div aria-hidden="true" className="tooltip-arrow" data-side={arrowSide} />
    </div>
  );
};
TooltipContent.displayName = "Tooltip.Content";

export type { AllTooltipContentProps, TooltipContentProps };
export { TooltipContent };
