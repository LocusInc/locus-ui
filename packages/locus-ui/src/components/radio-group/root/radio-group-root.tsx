"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef, useId } from "react";
import { MarginPropDefs, MarginProps } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import type { RadioContextValue } from "../../radio/radio-context";
import { RadioGroupContext } from "../radio-group-context";
import {
  RadioGroupRootInternalProps,
  RadioGroupRootPropsDefs,
} from "./radio-group-root.props";

interface AllRadioGroupRootProps
  extends RadioGroupRootInternalProps, MarginProps,
    Omit<RadioContextValue, "inputProps" | "variant" | "highContrast"> {}

type RadioGroupRootProps = AllRadioGroupRootProps &
  Omit<ComponentPropsWithoutRef<"fieldset">, keyof AllRadioGroupRootProps | "role">;

const RadioGroupRoot = forwardRef<HTMLFieldSetElement, RadioGroupRootProps>(
  (props, ref) => {
    const generatedName = useId();
    const { name = generatedName, size, color, blur, opacity, shadow, ...rest } = props;
    const {
      value,
      defaultValue,
      onValueChange,
      required,
      variant,
      highContrast,
      direction,
      className,
      style,
      dataAttrs,
      nativeProps,
    } = getComponentProps(rest, RadioGroupRootPropsDefs, MarginPropDefs);

    return (
      <RadioGroupContext.Provider
        value={{
          name,
          form: nativeProps.form,
          disabled: nativeProps.disabled,
          required,
          value,
          defaultValue,
          onValueChange,
          appearance: { variant, highContrast, size, color, blur, opacity, shadow },
        }}
      >
        <fieldset
          {...nativeProps}
          {...dataAttrs}
          ref={ref}
          role="radiogroup"
          aria-orientation={direction === "row" ? "horizontal" : "vertical"}
          aria-required={required}
          className={clsx("radio-group-root", className)}
          style={style}
        />
      </RadioGroupContext.Provider>
    );
  },
);
RadioGroupRoot.displayName = "RadioGroup";

export type { AllRadioGroupRootProps, RadioGroupRootProps };
export { RadioGroupRoot };
