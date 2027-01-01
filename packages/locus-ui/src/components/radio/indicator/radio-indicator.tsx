"use client";

import clsx from "clsx";
import React from "react";
import {
  BlurPropDefs,
  ColorPropDef,
  OpacityPropDefs,
  ShadowPropDefs,
  SizeProp,
  SizePropDef,
} from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { useRadioContext } from "../radio-context";
import {
  RadioIndicatorInternalProps,
  RadioIndicatorPropDefs,
} from "./radio-indicator.props";

interface AllRadioIndicatorProps
  extends RadioIndicatorInternalProps, SizeProp {}

type RadioIndicatorProps = AllRadioIndicatorProps &
  React.AriaAttributes &
  Pick<React.HTMLAttributes<HTMLSpanElement>, "className" | "style">;

const RadioIndicator = React.forwardRef<HTMLSpanElement, RadioIndicatorProps>(
  (props, ref) => {
    const { inputProps, highContrast, variant, ...appearance } = useRadioContext();
    const indicatorVariant = props.variant ?? variant;
    const { className, style, dataAttrs, ariaProps } = getComponentProps(
      { ...appearance, ...props, variant: indicatorVariant },
      RadioIndicatorPropDefs,
      SizePropDef,
      ColorPropDef,
      BlurPropDefs,
      ShadowPropDefs,
      OpacityPropDefs,
    );

    return (
      <span
        className="radio-control"
        data-variant={indicatorVariant}
        data-skeleton={indicatorVariant ? undefined : "block"}
      >
        <input
          {...ariaProps}
          {...inputProps}
          type="radio"
          className="radio-input"
          data-variant={indicatorVariant}
        />
        {indicatorVariant && (
          <span
            {...dataAttrs}
            ref={ref}
            className={clsx("radio-indicator", className)}
            style={style}
            data-high-contrast={highContrast || undefined}
            data-skeleton="block"
            aria-hidden="true"
          >
            <span className="radio-dot" />
          </span>
        )}
      </span>
    );
  },
);

RadioIndicator.displayName = "Radio.Indicator";

export type { AllRadioIndicatorProps, RadioIndicatorProps };
export { RadioIndicator };
