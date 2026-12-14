import clsx from "clsx";
import React, { FC } from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginProps,
  OpacityPropDefs,
  OpacityProps,
  PaddingProps,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { SeparatorInternalProps, SeparatorPropsDefs } from "./separator.props";

interface AllSeparatorProps
  extends SeparatorInternalProps, ColorProp, MarginProps, OpacityProps, PaddingProps {}

type SeparatorProps = AllSeparatorProps & React.HTMLAttributes<HTMLDivElement>;

/**
 * A component for visually separating content with a line
 */
const Separator: FC<SeparatorProps> = (props) => {
  const { className, color, dataAttrs, opacity, style, ...rest } = getComponentProps(
    props,
    SeparatorPropsDefs,
    ColorPropDef,
    OpacityPropDefs,
  );

  return (
    <div
      className={clsx("separator", className)}
      style={style}

      {...rest}
      {...dataAttrs}
    />
  );
};
Separator.displayName = "Separator";

export { AllSeparatorProps, Separator, SeparatorProps };
