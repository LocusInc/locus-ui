"use client";

import clsx from "clsx";
import { ButtonHTMLAttributes, forwardRef, useState } from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  BlurPropDefs,
  ShadowPropDefs,
  OpacityPropDefs,
  BlurProps,
  ShadowProps,
  OpacityProps,
  PaddingPropDefs,
  PaddingProps,
  RadiusPropDefs,
  RadiusProps,
  SizeProp,
  SizePropDef,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { ButtonRootInternalProps, ButtonRootPropsDefs } from "./button.props";

interface AllButtonRootProps
  extends
    ButtonRootInternalProps,
    ColorProp,
    MarginProps,
    BlurProps,
    ShadowProps,
    OpacityProps,
    PaddingProps,
    RadiusProps,
    SizeProp {}

type ButtonRootProps = AllButtonRootProps &
  ButtonHTMLAttributes<HTMLButtonElement>;

const Button = forwardRef<HTMLButtonElement, ButtonRootProps>((props, ref) => {
  const {
    color,
    blur,
    shadow,
    opacity,
    variant,
    className,
    dataAttrs,
    disabled,
    highContrast,
    readonly,
    onMouseEnter,
    onMouseLeave,
    children,
    ...rest
  } = getComponentProps(
    props,
    ButtonRootPropsDefs,
    ColorPropDef,
    MarginPropDefs,
    BlurPropDefs,
    ShadowPropDefs,
    OpacityPropDefs,
    PaddingPropDefs,
    RadiusPropDefs,
    SizePropDef,
  );

  const [hovered, setHovered] = useState(false);

  return (
    <button
      ref={ref}
      className={clsx("button", className)}
      data-variant={variant}
      data-disabled={disabled ? true : undefined}
      data-high-contrast={highContrast ? true : undefined}
      data-readonly={readonly ? true : undefined}
      data-hovered={hovered ? true : undefined}
      disabled={disabled || readonly}
      onMouseEnter={(event) => {
        setHovered(true);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        setHovered(false);
        onMouseLeave?.(event);
      }}
      {...dataAttrs}
      {...rest}
    >
      <span>{children}</span>
    </button>
  );
});
Button.displayName = "Button";

export { AllButtonRootProps, Button, ButtonRootProps };
