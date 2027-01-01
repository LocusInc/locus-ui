import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  PaddingPropDefs,
  PaddingProps,
  RadiusPropDefs,
  RadiusProps,
  ShadowPropDefs,
  ShadowProps,
  SizeProp,
  SizePropDef,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { KbdRootInternalProps, KbdRootPropsDefs } from "./kbd.props";

type KbdRootProps = KbdRootInternalProps &
  ColorProp & MarginProps & PaddingProps & RadiusProps & ShadowProps & SizeProp &
  Omit<ComponentPropsWithoutRef<"kbd">, "color">;

/** Displays a key or shortcut without registering a keyboard handler. */
const Kbd = forwardRef<HTMLElement, KbdRootProps>((props, ref) => {
  const { className, dataAttrs, nativeProps, style } = getComponentProps(
    props,
    KbdRootPropsDefs,
    ColorPropDef,
    MarginPropDefs,
    PaddingPropDefs,
    RadiusPropDefs,
    ShadowPropDefs,
    SizePropDef,
  );
  const { children, "aria-label": label, ...rest } = nativeProps;

  // A native kbd has no nameable role. Expose the spoken alternative as text.
  return (
    <kbd
      {...rest}
      {...dataAttrs}
      ref={ref}
      className={clsx("kbd", className)}
      style={style}
      data-skeleton="text"
    >
      {label?.trim() ? (
        <>
          <span aria-hidden="true">{children}</span>
          <span className="kbd-label">{label}</span>
        </>
      ) : children}
    </kbd>
  );
});

Kbd.displayName = "Kbd";

export { Kbd };
export type { KbdRootProps };
