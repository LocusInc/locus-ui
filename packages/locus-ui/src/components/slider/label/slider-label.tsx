"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { Text } from "../../text";
import { SliderLabelInternalProps, SliderLabelPropDefs } from "./slider-label.props";

type SliderLabelProps = SliderLabelInternalProps & ComponentPropsWithoutRef<"label">;

const SliderLabel = forwardRef<HTMLLabelElement, SliderLabelProps>((props, ref) => {
  const { className, style, dataAttrs, nativeProps } = getComponentProps(
    props,
    SliderLabelPropDefs,
  );
  const { children, ...labelProps } = nativeProps;

  return (
    <label
      {...labelProps}
      {...dataAttrs}
      ref={ref}
      className={clsx("slider-label", className)}
      style={style}
    >
      <Text as="span">{children}</Text>
    </label>
  );
});

SliderLabel.displayName = "Slider.Label";

export type { SliderLabelProps };
export { SliderLabel };
