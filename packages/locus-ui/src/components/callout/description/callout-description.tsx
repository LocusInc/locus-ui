"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";

type CalloutDescriptionProps = ComponentPropsWithoutRef<"div">;

const CalloutDescription = forwardRef<HTMLDivElement, CalloutDescriptionProps>(
  ({ className, ...props }, ref) => (
    <div
      {...props}
      ref={ref}
      className={clsx("callout-description", className)}
      data-skeleton="text"
    />
  ),
);

CalloutDescription.displayName = "Callout.Description";

export { CalloutDescription };
export type { CalloutDescriptionProps };
