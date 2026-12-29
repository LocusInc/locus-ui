"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef, useId } from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  RadiusPropDefs,
  RadiusProps,
  SizeProp,
  SizePropDef,
} from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { SegmentedControlContext } from "../segmented-control-context";
import {
  SegmentedControlRootInternalProps,
  SegmentedControlRootPropDefs,
} from "./segmented-control-root.props";

type SegmentedControlRootProps = SegmentedControlRootInternalProps &
  ColorProp & MarginProps & RadiusProps & SizeProp &
  Omit<ComponentPropsWithoutRef<"fieldset">, "color" | "defaultValue" | "role">;

const SegmentedControlRoot = forwardRef<HTMLFieldSetElement, SegmentedControlRootProps>(
  (props, ref) => {
    const generatedName = useId();
    const {
      variant,
      value,
      defaultValue,
      onValueChange,
      required,
      className,
      style,
      dataAttrs,
      nativeProps,
    } = getComponentProps(
      props,
      SegmentedControlRootPropDefs,
      MarginPropDefs,
      RadiusPropDefs,
      SizePropDef,
      ColorPropDef,
    );
    const { name = generatedName, ...fieldsetProps } = nativeProps;

    return (
      <SegmentedControlContext.Provider
        value={{
          name,
          variant,
          form: fieldsetProps.form,
          disabled: fieldsetProps.disabled,
          required,
          value,
          defaultValue,
          onValueChange,
        }}
      >
        <fieldset
          {...fieldsetProps}
          {...dataAttrs}
          data-radius={variant || props.radius ? dataAttrs["data-radius"] : undefined}
          ref={ref}
          role="radiogroup"
          aria-orientation="horizontal"
          aria-required={required}
          className={clsx("segmented-control-root", className)}
          style={style}
        />
      </SegmentedControlContext.Provider>
    );
  },
);
SegmentedControlRoot.displayName = "SegmentedControl.Root";

export { SegmentedControlRoot };
export type { SegmentedControlRootProps };
