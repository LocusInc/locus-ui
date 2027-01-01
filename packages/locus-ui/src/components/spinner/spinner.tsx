import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  OpacityPropDefs,
  OpacityProps,
  PaddingPropDefs,
  PaddingProps,
  SizeProp,
  SizePropDef,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { SpinnerRootInternalProps, SpinnerRootPropsDefs } from "./spinner.props";

type SpinnerRootProps = SpinnerRootInternalProps &
  ColorProp & MarginProps & OpacityProps & PaddingProps & SizeProp &
  Omit<ComponentPropsWithoutRef<"span">, "children" | "color">;

const Spinner = forwardRef<HTMLSpanElement, SpinnerRootProps>((props, ref) => {
  const { className, dataAttrs, nativeProps, style, label, variant } = getComponentProps(
    props,
    SpinnerRootPropsDefs,
    ColorPropDef,
    MarginPropDefs,
    OpacityPropDefs,
    PaddingPropDefs,
    SizePropDef,
  );
  const status = label?.trim();

  return (
    <span
      {...nativeProps}
      {...dataAttrs}
      ref={ref}
      className={clsx("spinner", className)}
      style={style}
      role={status ? "status" : undefined}
      aria-hidden={status ? undefined : true}
      data-skeleton="block"
    >
      <svg
        aria-hidden="true"
        width="1em"
        height="1em"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        {variant === "ring" ? (
          <>
            <circle cx="12" cy="12" r="10" opacity="0.2" />
            <path d="M12 2a10 10 0 0 1 10 10" />
          </>
        ) : (
          Array.from({ length: 8 }, (_, index) => (
            <line
              key={index}
              x1="12"
              y1="2"
              x2="12"
              y2="6.5"
              transform={`rotate(${-45 * index} 12 12)`}
              opacity={1 - index * 0.12}
            />
          ))
        )}
      </svg>
      {status && <span className="spinner-label">{status}</span>}
    </span>
  );
});

Spinner.displayName = "Spinner";

export { Spinner };
export type { SpinnerRootProps };
