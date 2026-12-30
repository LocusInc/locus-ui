"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef, isValidElement } from "react";
import {
  AlignProp,
  AlignPropDef,
  BlurProps,
  ColorProp,
  MarginPropDefs,
  MarginProps,
  OpacityProps,
  ShadowProps,
  SizeProp,
} from "../../../props";
import {
  filterChildren,
  matchesComponent,
  WithOptionalStrictChildren,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import {
  RadioIndicator,
  RadioIndicatorProps,
} from "../indicator/radio-indicator";
import { RadioLabel, RadioLabelProps } from "../label/radio-label";
import { RadioContext } from "../radio-context";
import {
  RadioRootInternalProps,
  RadioRootPropsDefs,
} from "./radio-root.props";
import { useGroupedRadio } from "./use-grouped-radio";
import { useRadioInput } from "./use-radio-input";

interface AllRadioRootProps
  extends
    RadioRootInternalProps,
    AlignProp,
    BlurProps,
    ColorProp,
    MarginProps,
    OpacityProps,
    ShadowProps,
    SizeProp {}

type RadioRootProps = AllRadioRootProps &
  WithOptionalStrictChildren<
    Omit<
      ComponentPropsWithoutRef<"input">,
      keyof AllRadioRootProps | "type" | "readOnly" | "defaultValue"
    >,
    RadioLabelProps | RadioIndicatorProps
  >;

const ALLOWED_CHILDREN = [
  RadioLabel.displayName!,
  RadioIndicator.displayName!,
];

const RadioRoot = forwardRef<HTMLInputElement, RadioRootProps>(
  (props, ref) => {
    const { children, size, color, blur, opacity, shadow, ...rootProps } = useGroupedRadio(props);
    const {
      variant,
      highContrast,
      onCheckedChange,
      className,
      style,
      dataAttrs,
      nativeProps,
    } = getComponentProps(
      rootProps,
      RadioRootPropsDefs,
      AlignPropDef,
      MarginPropDefs,
    );
    const inputProps = useRadioInput({ ...nativeProps, onCheckedChange }, ref);

    const validChildren = filterChildren(children, ALLOWED_CHILDREN, {
      parentDisplayName: RadioRoot.displayName,
      allowedTypes: [RadioLabel, RadioIndicator],
    });
    const indicator = validChildren.find(
      (child) => isValidElement(child) && matchesComponent(child.type, RadioIndicator),
    );
    const labels = validChildren.filter(
      (child) => isValidElement(child) && matchesComponent(child.type, RadioLabel),
    );

    return (
      <RadioContext.Provider
        value={{
          inputProps,
          variant,
          highContrast,
          size,
          color,
          blur,
          opacity,
          shadow,
        }}
      >
        <div
          {...dataAttrs}
          className={clsx("radio-root", className)}
          style={style}
          data-disabled={nativeProps.disabled || undefined}
        >
          {indicator ?? <RadioIndicator />}
          {labels}
        </div>
      </RadioContext.Provider>
    );
  },
);
RadioRoot.displayName = "Radio";

export type { AllRadioRootProps, RadioRootProps };
export { RadioRoot };
