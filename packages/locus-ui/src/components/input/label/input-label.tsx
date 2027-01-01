"use client";

import clsx from "clsx";
import { forwardRef, LabelHTMLAttributes } from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { Text } from "../../text";
import { useInputContext } from "../input-context";
import {
  InputLabelInternalProps,
  InputLabelPropDefs,
} from "./input-label.props";

type InputLabelProps = InputLabelInternalProps &
  Omit<LabelHTMLAttributes<HTMLLabelElement>, "htmlFor">;

const InputLabel = forwardRef<HTMLLabelElement, InputLabelProps>(
  (props, ref) => {
    const { inputId, disabled, required, variant } = useInputContext();
    const { className, children, position, dataAttrs, ...rest } =
      getComponentProps(props, InputLabelPropDefs);

    return (
      <label
        {...rest}
        {...dataAttrs}
        ref={ref}
        htmlFor={inputId}
        className={clsx("input-label", className)}
        data-position={position}
      >
        {variant ? (
          <Text as="span" disabled={disabled}>
            {children}
          </Text>
        ) : (
          <span data-skeleton="text">{children}</span>
        )}
        {required && <span aria-hidden="true"> *</span>}
      </label>
    );
  },
);

InputLabel.displayName = "Input.Label";

export { InputLabel };
export type { InputLabelProps };
