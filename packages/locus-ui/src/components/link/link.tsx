import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import {
  BlurPropDefs,
  BlurProps,
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  OpacityPropDefs,
  OpacityProps,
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
import { LinkRootInternalProps, LinkRootPropsDefs } from "./link.props";

type LinkRootProps = LinkRootInternalProps &
  BlurProps & ColorProp & MarginProps & OpacityProps & PaddingProps &
  RadiusProps & ShadowProps & SizeProp &
  Omit<ComponentPropsWithoutRef<"a">, "color">;

const Link = forwardRef<HTMLAnchorElement, LinkRootProps>((props, ref) => {
  const { variant, disabled, className, dataAttrs, nativeProps, style } = getComponentProps(
    props,
    LinkRootPropsDefs,
    BlurPropDefs,
    ColorPropDef,
    MarginPropDefs,
    OpacityPropDefs,
    PaddingPropDefs,
    RadiusPropDefs,
    ShadowPropDefs,
    SizePropDef,
  );

  return (
    <a
      {...nativeProps}
      {...dataAttrs}
      ref={ref}
      className={clsx("link", variant && "text", className)}
      style={style}
      data-radius={variant ? dataAttrs["data-radius"] : undefined}
      data-skeleton="text"
      href={disabled ? undefined : nativeProps.href}
      role={disabled ? "link" : nativeProps.role}
      aria-disabled={disabled || nativeProps["aria-disabled"]}
      tabIndex={disabled ? undefined : nativeProps.tabIndex}
      onClick={disabled ? undefined : nativeProps.onClick}
      onAuxClick={disabled ? undefined : nativeProps.onAuxClick}
    />
  );
});
Link.displayName = "Link";

export { Link };
export type { LinkRootProps };
