"use client";

import clsx from "clsx";
import React from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { Text } from "../../text";
import { useCheckboxContext } from "../checkbox-context";
import {
  CheckboxLabelInternalProps,
  CheckboxLabelPropDefs,
} from "./checkbox-label.props";

interface AllCheckboxLabelProps extends CheckboxLabelInternalProps {}

type CheckboxLabelProps = AllCheckboxLabelProps &
  Omit<React.HTMLAttributes<HTMLLabelElement>, "children"> & {
    children?: React.ReactNode;
  };

/** Label for a checkbox component. */
const CheckboxLabel = React.forwardRef<HTMLLabelElement, CheckboxLabelProps>(
  (props, ref) => {
    const { inputId } = useCheckboxContext();
    const { className, style, dataAttrs, nativeProps } = getComponentProps(
      props,
      CheckboxLabelPropDefs,
    );

    return (
      <label
        {...nativeProps}
        style={style}
        ref={ref}
        htmlFor={inputId}
        className={clsx("checkbox-label", className)}
        {...dataAttrs}
      >
        <Text as="span">{nativeProps.children}</Text>
      </label>
    );
  },
);

CheckboxLabel.displayName = "Checkbox.Label";

export type { AllCheckboxLabelProps, CheckboxLabelProps };
export { CheckboxLabel };
