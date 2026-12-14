import clsx from "clsx";
import {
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
  SizeProp,
  SizePropDef,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { BadgeRootInternalProps, BadgeRootPropsDefs } from "./badge.props";

interface AllBadgeRootProps
  extends
    BadgeRootInternalProps,
    ColorProp,
    MarginProps,
    OpacityProps,
    PaddingProps,
    RadiusProps,
    SizeProp {}

type BadgeRootProps = AllBadgeRootProps & React.HTMLAttributes<HTMLDivElement>;

const Badge: React.FC<BadgeRootProps> = (props) => {
  const { color, opacity, variant, className, dataAttrs, ...rest } = getComponentProps(
    props,
    BadgeRootPropsDefs,
    ColorPropDef,
    MarginPropDefs,
    OpacityPropDefs,
    PaddingPropDefs,
    RadiusPropDefs,
    SizePropDef,
  );

  return (
    <div
      className={clsx("badge", className)}
      data-variant={variant}
      {...dataAttrs}
      {...rest}
    >
      {props.children}
    </div>
  );
};

export { AllBadgeRootProps, Badge, BadgeRootProps };
