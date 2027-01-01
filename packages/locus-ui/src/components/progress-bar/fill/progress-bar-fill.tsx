"use client";

import clsx from "clsx";
import { FC, HTMLAttributes, useContext } from "react";
import { ColorProp, ColorPropDef, MarginProps, SizeProp } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { getFillValue, toPercentage } from "../progress-bar-value";
import { ProgressBarContext } from "../progress-bar-context";
import {
  ProgressBarFillInternalProps,
  ProgressBarFillPropsDefs,
} from "./progress-bar-fill.props";

interface AllProgressBarFillProps
  extends ProgressBarFillInternalProps, ColorProp, MarginProps, SizeProp {}

/**
 * A visual segment of the progress bar. The root reports completion.
 */
type ProgressBarFillProps = AllProgressBarFillProps &
  HTMLAttributes<HTMLDivElement>;

const ProgressBarFill: FC<ProgressBarFillProps> = (props) => {
  const context = useContext(ProgressBarContext);
  const { value, style, className, dataAttrs, nativeProps } =
    getComponentProps(
      { ...props, color: props.color ?? context?.color },
      ProgressBarFillPropsDefs,
      ColorPropDef,
    );

  const fraction = getFillValue(value) / Math.max(1, context?.fillTotal ?? 1);
  const width = context?.indeterminate
    ? undefined
    : `${toPercentage(fraction)}%`;

  return (
    <div
      data-variant={context?.variant}
      style={{ ...style, width }}
      className={clsx("progress-bar-fill", className)}
      {...dataAttrs}
      {...nativeProps}
      aria-hidden="true"
    />
  );
};

ProgressBarFill.displayName = "ProgressBar.Fill";

export type { AllProgressBarFillProps, ProgressBarFillProps };
export { ProgressBarFill };
