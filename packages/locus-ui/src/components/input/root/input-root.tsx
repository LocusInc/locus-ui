"use client";

import { forwardRef, InputHTMLAttributes } from "react";
import { InputLayoutProps, useInputLayout } from "./use-input-layout";

type InputRootProps = InputLayoutProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "color" | "children"> & {
    /** Native input size in characters. Use size for the visual size. */
    htmlSize?: number;
  };

const InputRoot = forwardRef<HTMLInputElement, InputRootProps>(
  ({ htmlSize, type = "text", ...props }, ref) => {
    const { fieldProps, renderLayout } = useInputLayout(props);

    return renderLayout(
      <input {...fieldProps} ref={ref} type={type} size={htmlSize} />,
    );
  },
);

InputRoot.displayName = "Input.Root";

export { InputRoot };
type InputProps = InputRootProps;

export type { InputProps, InputRootProps };
