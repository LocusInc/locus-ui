"use client";

import clsx from "clsx";
import { FC, HTMLAttributes, isValidElement } from "react";
import {
  BlurPropDefs,
  ShadowPropDefs,
  BlurProps,
  ShadowProps,
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  RadiusPropDefs,
  RadiusProps,
  SizeProp,
  SizePropDef,
} from "../../../props";
import {
  filterChildren,
  WithOptionalStrictChildren,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import {
  ProgressBarFill,
  ProgressBarFillProps,
} from "../fill/progress-bar-fill";
import { getFillValue, toPercentage } from "../progress-bar-value";
import { ProgressBarContext } from "../progress-bar-context";
import {
  ProgressBarRootInternalProps,
  ProgressBarRootPropsDefs,
} from "./progress-bar-root.props";

interface AllProgressBarRootProps
  extends
    ProgressBarRootInternalProps,
    BlurProps,
    ShadowProps,
    ColorProp,
    MarginProps,
    RadiusProps,
    SizeProp {}

const ALLOWED_CHILDREN = [ProgressBarFill.displayName!];

type ProgressBarRootProps = AllProgressBarRootProps &
  WithOptionalStrictChildren<
    HTMLAttributes<HTMLDivElement>,
    ProgressBarFillProps
  >;

const ProgressBarRoot: FC<ProgressBarRootProps> = (props) => {
  const {
    value,
    getValueText,
    size,
    color,
    variant,
    className,
    dataAttrs,
    style,
    nativeProps,
  } = getComponentProps(
    props,
    ProgressBarRootPropsDefs,
    BlurPropDefs,
    ShadowPropDefs,
    ColorPropDef,
    MarginPropDefs,
    RadiusPropDefs,
    SizePropDef,
  );

  const validChildren = filterChildren(props.children, ALLOWED_CHILDREN, {
    parentDisplayName: ProgressBarRoot.displayName,
    allowedTypes: [ProgressBarFill],
  });

  const indeterminate = value === null;
  const fills = indeterminate
    ? []
    : validChildren.filter(isValidElement<ProgressBarFillProps>);

  let fillTotal = 0;
  let completion = fills.length ? 0 : getFillValue(value);
  for (const fill of fills) {
    const fraction = getFillValue(fill.props.value);
    fillTotal += fraction;
    if (!fill.props.decorative) {
      completion += fraction;
    }
  }

  const progress = Number(Math.min(1, completion).toPrecision(15));
  const valueText =
    nativeProps["aria-valuetext"] ??
    (indeterminate ? undefined : getValueText?.(progress));

  return (
    <ProgressBarContext.Provider
      value={{ color, variant, fillTotal, indeterminate }}
    >
      <div
        {...nativeProps}
        {...dataAttrs}
        data-size={size}
        data-variant={variant}
        data-indeterminate={indeterminate || undefined}
        className={clsx("progress-bar-root", className)}
        style={style}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={indeterminate ? undefined : toPercentage(progress)}
        aria-valuetext={valueText}
      >
        {fills.length ? fills : <ProgressBarFill value={progress} />}
      </div>
    </ProgressBarContext.Provider>
  );
};
ProgressBarRoot.displayName = "ProgressBar.Root";

export type { AllProgressBarRootProps, ProgressBarRootProps };
export { ProgressBarRoot };
