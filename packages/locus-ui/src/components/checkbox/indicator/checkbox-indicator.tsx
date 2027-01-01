"use client";

import clsx from "clsx";
import React from "react";
import { CheckMark, Minus } from "../../../icons";
import {
  ColorPropDef,
  BlurPropDefs,
  OpacityPropDefs,
  RadiusPropDefs,
  SizeProp,
  SizePropDef,
} from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { useCheckboxContext } from "../checkbox-context";
import {
  CheckboxIndicatorInternalProps,
  CheckboxIndicatorPropDefs,
} from "./checkbox-indicator.props";

interface AllCheckboxIndicatorProps
  extends CheckboxIndicatorInternalProps, SizeProp {}

type CheckboxIndicatorProps = AllCheckboxIndicatorProps &
  Omit<React.HTMLAttributes<HTMLSpanElement>, "children">;

/**
 * Indicator for a checkbox component.
 * Supports checked, indeterminate, disabled, readonly, and high contrast states.
 */
const CheckboxIndicator: React.FC<CheckboxIndicatorProps> = React.forwardRef<
  HTMLSpanElement,
  CheckboxIndicatorProps
>((props, ref) => {
  const {
    inputId,
    inputRef,
    inputProps,
    checked,
    size,
    color,
    blur,
    opacity,
    disabled,
    readonly,
    highContrast,
    indeterminate,
    variant: contextVariant,
  } = useCheckboxContext();

  const { ariaProps, variant, className, style, dataAttrs } =
    getComponentProps(
      { size, ...props, color, blur, opacity },
      CheckboxIndicatorPropDefs,
      ColorPropDef,
      BlurPropDefs,
      OpacityPropDefs,
      RadiusPropDefs,
      SizePropDef,
    );

  const indicatorVariant = variant ?? contextVariant;
  const input = (
    <input
      {...ariaProps}
      {...inputProps}
      ref={inputRef}
      type="checkbox"
      id={inputId}
      className="checkbox-input"
      data-variant={indicatorVariant}
    />
  );

  return (
    <span
      className="checkbox-control"
      data-skeleton={indicatorVariant ? undefined : "block"}
      data-variant={indicatorVariant}
    >
      {input}
      {indicatorVariant && (
        <span
          ref={ref}
          style={style}
          data-skeleton="block"
          className={clsx("checkbox-indicator", className)}
          aria-hidden="true"
          {...dataAttrs}
          data-variant={indicatorVariant}
          data-checked={checked || undefined}
          data-disabled={disabled || undefined}
          data-readonly={readonly || undefined}
          data-high-contrast={highContrast || undefined}
          data-indeterminate={indeterminate || undefined}
        >
          {indeterminate ? (
            <Minus color="white" />
          ) : checked ? (
            <CheckMark color="white" />
          ) : null}
        </span>
      )}
    </span>
  );
});

CheckboxIndicator.displayName = "Checkbox.Indicator";

export type { AllCheckboxIndicatorProps, CheckboxIndicatorProps };
export { CheckboxIndicator };
