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
import { CodeRootInternalProps, CodeRootPropsDefs } from "./code.props";

type CodeRootProps = CodeRootInternalProps &
  BlurProps & ColorProp & MarginProps & OpacityProps & PaddingProps &
  RadiusProps & ShadowProps & SizeProp &
  Omit<ComponentPropsWithoutRef<"code">, "color">;

const Code = forwardRef<HTMLElement, CodeRootProps>((props, ref) => {
  const { variant, className, dataAttrs, nativeProps, style } = getComponentProps(
    props,
    CodeRootPropsDefs,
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
    <code
      {...nativeProps}
      {...dataAttrs}
      ref={ref}
      className={clsx("code", className)}
      style={style}
      data-radius={variant ? dataAttrs["data-radius"] : undefined}
      data-skeleton="text"
    />
  );
});
Code.displayName = "Code";

export { Code };
export type { CodeRootProps };
