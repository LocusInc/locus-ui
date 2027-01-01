"use client";

import clsx from "clsx";
import React from "react";
import { ColorPropDef, SizeProp, SizePropDef } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { useSwitchContext } from "../switch-context";
import {
  SwitchIndicatorInternalProps,
  SwitchIndicatorPropDefs,
} from "./switch-indicator.props";

interface AllSwitchIndicatorProps
  extends SwitchIndicatorInternalProps, SizeProp {}

type SwitchIndicatorProps = AllSwitchIndicatorProps &
  Omit<React.HTMLAttributes<HTMLSpanElement>, "children">;

/** Decorative thumb. The native input owns focus and switch semantics. */
const SwitchIndicator = React.forwardRef<HTMLSpanElement, SwitchIndicatorProps>(
  (props, ref) => {
    const context = useSwitchContext();
    const { className, style, dataAttrs } = getComponentProps(
      { size: context.size, ...props, color: context.color },
      SwitchIndicatorPropDefs,
      ColorPropDef,
      SizePropDef,
    );

    return (
      <span
        ref={ref}
        style={style}
        className={clsx("switch-indicator", className)}
        {...dataAttrs}
        data-variant={props.variant ?? context.variant}
        data-checked={context.checked}
        data-disabled={context.disabled || undefined}
        data-readonly={context.readonly || undefined}
      />
    );
  },
);

SwitchIndicator.displayName = "Switch.Indicator";

export type { AllSwitchIndicatorProps, SwitchIndicatorProps };
export { SwitchIndicator };
