"use client";

import clsx from "clsx";
import { forwardRef, HTMLAttributes } from "react";

type InputDescriptionProps = HTMLAttributes<HTMLDivElement>;

/** Helper text associated with the native input by Input.Root. */
const InputDescription = forwardRef<HTMLDivElement, InputDescriptionProps>(
  ({ className, ...props }, ref) => (
    <div
      data-skeleton="text"
      {...props}
      ref={ref}
      className={clsx("input-description", className)}
    />
  ),
);

InputDescription.displayName = "Input.Description";

export { InputDescription };
export type { InputDescriptionProps };
