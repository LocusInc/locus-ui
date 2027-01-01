"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { SizeProp, SizePropDef } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import {
  SliderIndicatorInternalProps,
  SliderIndicatorPropDefs,
} from "./slider-indicator.props";

interface AllSliderIndicatorProps extends SliderIndicatorInternalProps, SizeProp {}

type SliderIndicatorProps = AllSliderIndicatorProps &
  Omit<ComponentPropsWithoutRef<"span">, "children" | "tabIndex">;

const SliderIndicator = forwardRef<HTMLSpanElement, SliderIndicatorProps>(
  (props, ref) => {
    const { className, style, dataAttrs, nativeProps } = getComponentProps(
      props,
      SliderIndicatorPropDefs,
      SizePropDef,
    );

    return (
      <span
        {...nativeProps}
        {...dataAttrs}
        ref={ref}
        aria-hidden="true"
        className={clsx("slider-indicator", className)}
        style={style}
      />
    );
  },
);

SliderIndicator.displayName = "Slider.Indicator";

export type { AllSliderIndicatorProps, SliderIndicatorProps };
export { SliderIndicator };
