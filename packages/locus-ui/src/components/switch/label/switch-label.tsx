"use client";

import clsx from "clsx";
import React from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { Text } from "../../text";
import { useSwitchContext } from "../switch-context";
import {
  SwitchLabelInternalProps,
  SwitchLabelPropDefs,
} from "./switch-label.props";

interface AllSwitchLabelProps extends SwitchLabelInternalProps {}

type SwitchLabelProps = AllSwitchLabelProps &
  Omit<React.HTMLAttributes<HTMLLabelElement>, "children"> & {
    children?: React.ReactNode;
  };

/** Label for a switch component. */
const SwitchLabel = React.forwardRef<HTMLLabelElement, SwitchLabelProps>(
  (props, ref) => {
    const { inputId } = useSwitchContext();
    const { className, style, dataAttrs, nativeProps } = getComponentProps(
      props,
      SwitchLabelPropDefs,
    );

    return (
      <label
        {...nativeProps}
        style={style}
        ref={ref}
        htmlFor={inputId}
        className={clsx("switch-label", className)}
        {...dataAttrs}
      >
        <Text as="span">{nativeProps.children}</Text>
      </label>
    );
  },
);

SwitchLabel.displayName = "Switch.Label";

export type { AllSwitchLabelProps, SwitchLabelProps };
export { SwitchLabel };
