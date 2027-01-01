"use client";

import clsx from "clsx";
import React from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { Text } from "../../text";
import { useRadioContext } from "../radio-context";
import {
  RadioLabelInternalProps,
  RadioLabelPropDefs,
} from "./radio-label.props";

interface AllRadioLabelProps extends RadioLabelInternalProps {}

type RadioLabelProps = AllRadioLabelProps &
  Omit<React.HTMLAttributes<HTMLLabelElement>, "children"> & {
    children?: React.ReactNode;
  };

/** Label for a radio button component. */
const RadioLabel = React.forwardRef<HTMLLabelElement, RadioLabelProps>(
  (props, ref) => {
    const { inputProps } = useRadioContext();
    const { className, style, dataAttrs, nativeProps } = getComponentProps(
      props,
      RadioLabelPropDefs,
    );

    return (
      <label
        {...nativeProps}
        style={style}
        ref={ref}
        htmlFor={inputProps.id}
        className={clsx("radio-label", className)}
        {...dataAttrs}
      >
        <Text as="span">{nativeProps.children}</Text>
      </label>
    );
  },
);

RadioLabel.displayName = "Radio.Label";

export type { AllRadioLabelProps, RadioLabelProps };
export { RadioLabel };
