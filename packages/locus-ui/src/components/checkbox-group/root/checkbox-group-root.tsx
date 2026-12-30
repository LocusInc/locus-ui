"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { MarginPropDefs, MarginProps } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { CheckBoxGroupAppearance, CheckBoxGroupContext } from "../checkbox-group-context";
import {
  CheckBoxGroupRootInternalProps,
  CheckBoxGroupRootPropsDefs,
} from "./checkbox-group-root.props";
import { useCheckBoxGroupValue } from "./use-checkbox-group-value";

interface AllCheckBoxGroupRootProps
  extends CheckBoxGroupRootInternalProps, MarginProps,
    Omit<CheckBoxGroupAppearance, "variant" | "highContrast"> {}

type CheckBoxGroupRootProps = AllCheckBoxGroupRootProps &
  Omit<ComponentPropsWithoutRef<"fieldset">, keyof AllCheckBoxGroupRootProps>;

const CheckBoxGroupRoot = forwardRef<HTMLFieldSetElement, CheckBoxGroupRootProps>(
  (props, ref) => {
    const {
      name,
      size,
      color,
      blur,
      opacity,
      shadow,
      ...rest
    } = props;
    const {
      value,
      defaultValue,
      onValueChange,
      variant,
      highContrast,
      readonly,
      className,
      style,
      dataAttrs,
      nativeProps,
    } = getComponentProps(rest, CheckBoxGroupRootPropsDefs, MarginPropDefs);
    const { fieldsetRef, selection, onCheckedChange } = useCheckBoxGroupValue(
      { value, defaultValue, onValueChange, form: nativeProps.form },
      ref,
    );

    return (
      <CheckBoxGroupContext.Provider
        value={{
          name,
          form: nativeProps.form,
          disabled: nativeProps.disabled,
          readonly,
          value: selection,
          onCheckedChange,
          appearance: { variant, highContrast, size, color, blur, opacity, shadow },
        }}
      >
        <fieldset
          {...nativeProps}
          {...dataAttrs}
          ref={fieldsetRef}
          className={clsx("checkbox-group-root", className)}
          style={style}
        />
      </CheckBoxGroupContext.Provider>
    );
  },
);
CheckBoxGroupRoot.displayName = "CheckBoxGroup";

export type { AllCheckBoxGroupRootProps, CheckBoxGroupRootProps };
export { CheckBoxGroupRoot };
