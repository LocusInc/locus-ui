import clsx from "clsx";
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
import { BadgeRootInternalProps, BadgeRootPropsDefs } from "./badge.props";

interface AllBadgeRootProps
  extends
    BadgeRootInternalProps,
    ColorProp,
    MarginProps,
    BlurProps,
    ShadowProps,
    OpacityProps,
    PaddingProps,
    RadiusProps,
    SizeProp {}

type BadgeRootProps = AllBadgeRootProps & React.HTMLAttributes<HTMLSpanElement>;

const Badge: React.FC<BadgeRootProps> = (props) => {
  const { className, dataAttrs, nativeProps, style } = getComponentProps(
    props,
    BadgeRootPropsDefs,
    ColorPropDef,
    MarginPropDefs,
    BlurPropDefs,
    ShadowPropDefs,
    OpacityPropDefs,
    PaddingPropDefs,
    RadiusPropDefs,
    SizePropDef,
  );

  return (
    <span
      data-skeleton="block"
      className={clsx("badge", className)}
      style={style}
      {...dataAttrs}
      {...nativeProps}
    />
  );
};

export type { AllBadgeRootProps, BadgeRootProps };
export { Badge };
