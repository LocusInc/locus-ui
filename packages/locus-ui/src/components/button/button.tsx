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

function ButtonSpinner() {
  return (
    <svg
      className="button-spinner"
      aria-hidden="true"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      {Array.from({ length: 8 }, (_, index) => (
        <line
          key={index}
          x1="12"
          y1="2"
          x2="12"
          y2="6.5"
          transform={`rotate(${-45 * index} 12 12)`}
          opacity={1 - index * 0.12}
        />
      ))}
    </svg>
  );
}

const Button = forwardRef<HTMLButtonElement, ButtonRootProps>((props, ref) => {
  const {
    className,
    style,
    dataAttrs,
    startIcon,
    endIcon,
    disabled,
    loading,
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
    props.loading ? { ...props, disabled: true } : props,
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
  const blocked = readonly || loading;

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
    if (blocked) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClickCapture?.(event);
  }

  function handleKeyCapture(event: KeyboardEvent<HTMLButtonElement>) {
    if (blocked && (event.key === "Enter" || event.key === " ")) {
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
      aria-busy={loading ? true : rest["aria-busy"]}
      aria-disabled={readonly && !disabled ? true : rest["aria-disabled"]}
      onClickCapture={handleClickCapture}
      onKeyDownCapture={handleKeyCapture}
      onKeyUpCapture={handleKeyCapture}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span>
        {startIcon && (
          <span className="button-icon" data-side="start" aria-hidden="true">
            {startIcon}
          </span>
        )}
        {children}
        {endIcon && (
          <span className="button-icon" data-side="end" aria-hidden="true">
            {endIcon}
          </span>
        )}
      </span>
      {loading && dataAttrs["data-variant"] && <ButtonSpinner />}
    </button>
  );
});
Button.displayName = "Button";

export type { AllButtonRootProps, ButtonRootProps };
export { Button };
