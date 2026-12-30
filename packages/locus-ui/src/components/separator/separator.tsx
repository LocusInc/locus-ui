import clsx from "clsx";
import React, { FC } from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  OpacityPropDefs,
  OpacityProps,
  PaddingPropDefs,
  PaddingProps,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { SeparatorInternalProps, SeparatorPropsDefs } from "./separator.props";

interface AllSeparatorProps
  extends
    SeparatorInternalProps,
    ColorProp,
    MarginProps,
    OpacityProps,
    PaddingProps {}

type SeparatorProps = AllSeparatorProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, "tabIndex">;

/**
 * A static divider between groups of content.
 */
const Separator: FC<SeparatorProps> = (props) => {
  const { className, dataAttrs, decorative, direction, nativeProps, style } =
    getComponentProps(
      props,
      SeparatorPropsDefs,
      ColorPropDef,
      MarginPropDefs,
      OpacityPropDefs,
      PaddingPropDefs,
    );

  return (
    <div
      {...nativeProps}
      {...dataAttrs}
      className={clsx("separator", className)}
      style={style}
      role={decorative ? undefined : "separator"}
      aria-orientation={decorative ? undefined : direction}
      aria-hidden={decorative ? true : nativeProps["aria-hidden"]}
      tabIndex={undefined}
    />
  );
};
Separator.displayName = "Separator";

export type { AllSeparatorProps, SeparatorProps };
export { Separator };
