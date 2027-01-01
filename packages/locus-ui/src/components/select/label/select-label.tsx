"use client";

import clsx from "clsx";
import * as React from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { Text } from "../../text";
import { useSelectContext } from "../select-context";
import {
  SelectLabelInternalProps,
  SelectLabelPropDefs,
} from "./select-label.props";

interface AllSelectLabelProps extends SelectLabelInternalProps {}

type SelectLabelProps = AllSelectLabelProps &
  Omit<React.HTMLAttributes<HTMLLabelElement>, "children"> & {
    children?: React.ReactNode;
  };

/** Label for a select component. */
const SelectLabel = React.forwardRef<HTMLLabelElement, SelectLabelProps>(
  (props, ref) => {
    const context = useSelectContext();
    const { className, style, dataAttrs, nativeProps } = getComponentProps(
      props,
      SelectLabelPropDefs,
    );

    return (
      <label
        {...nativeProps}
        style={style}
        id={context.labelId}
        ref={ref}
        htmlFor={context.triggerId}
        className={clsx("select-label", className)}
        {...dataAttrs}
      >
        <Text as="span" disabled={context.disabled}>{nativeProps.children}</Text>
      </label>
    );
  },
);

SelectLabel.displayName = "Select.Label";

export type { AllSelectLabelProps, SelectLabelProps };
export { SelectLabel };
