"use client";

import clsx from "clsx";
import {
  ButtonHTMLAttributes,
  forwardRef,
  KeyboardEvent,
  MouseEvent,
  useState,
} from "react";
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
    className,
    style,
    dataAttrs,
    disabled,
    readonly,
    nativeProps: {
      type = "button",
      children,
      onMouseEnter,
      onMouseLeave,
      onClickCapture,
      onKeyDownCapture,
      onKeyUpCapture,
      ...rest
    },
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

  function handleMouseEnter(event: MouseEvent<HTMLButtonElement>) {
    setHovered(true);
    onMouseEnter?.(event);
  }

  function handleMouseLeave(event: MouseEvent<HTMLButtonElement>) {
    setHovered(false);
    onMouseLeave?.(event);
  }

  // Block activation before nested handlers or native form actions can run.
  function handleClickCapture(event: MouseEvent<HTMLButtonElement>) {
    if (readonly) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClickCapture?.(event);
  }

  function handleKeyCapture(event: KeyboardEvent<HTMLButtonElement>) {
    if (readonly && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (event.type === "keydown") {
      onKeyDownCapture?.(event);
    } else {
      onKeyUpCapture?.(event);
    }
  }

  return (
    <button
      {...dataAttrs}
      {...rest}
      ref={ref}
      type={type}
      className={clsx("button", className)}
      style={style}
      data-hovered={hovered && !disabled && !readonly ? true : undefined}
      disabled={disabled}
      aria-disabled={readonly && !disabled ? true : rest["aria-disabled"]}
      onClickCapture={handleClickCapture}
      onKeyDownCapture={handleKeyCapture}
      onKeyUpCapture={handleKeyCapture}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span>{children}</span>
    </button>
  );
});
Button.displayName = "Button";

export type { AllButtonRootProps, ButtonRootProps };
export { Button };
