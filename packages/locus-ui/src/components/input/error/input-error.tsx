"use client";

import clsx from "clsx";
import { forwardRef, HTMLAttributes } from "react";

type InputErrorProps = HTMLAttributes<HTMLDivElement>;

/** Announce validation errors without moving focus away from the field. */
const InputError = forwardRef<HTMLDivElement, InputErrorProps>(
  ({ className, ...props }, ref) => (
    <div
      data-skeleton="text"
      role="alert"
      {...props}
      ref={ref}
      className={clsx("input-error", className)}
    />
  ),
);

InputError.displayName = "Input.Error";

export { InputError };
export type { InputErrorProps };
