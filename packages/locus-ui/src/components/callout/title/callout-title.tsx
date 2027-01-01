"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";

type CalloutTitleProps = ComponentPropsWithoutRef<"strong">;

const CalloutTitle = forwardRef<HTMLElement, CalloutTitleProps>(
  ({ className, ...props }, ref) => (
    <strong
      {...props}
      ref={ref}
      className={clsx("callout-title", className)}
      data-skeleton="text"
    />
  ),
);

CalloutTitle.displayName = "Callout.Title";

export { CalloutTitle };
export type { CalloutTitleProps };
