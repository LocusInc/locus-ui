"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { Button } from "../../button";
import { useCalloutContext } from "../callout-context";

type CalloutActionProps = ComponentPropsWithoutRef<typeof Button>;

const CalloutAction = forwardRef<HTMLButtonElement, CalloutActionProps>(
  ({ className, variant, size = "sm", ...props }, ref) => {
    const callout = useCalloutContext();

    return (
      <Button
        {...props}
        ref={ref}
        size={size}
        variant={variant ?? (callout.variant ? "outlined" : undefined)}
        className={clsx("callout-action", className)}
      />
    );
  },
);

CalloutAction.displayName = "Callout.Action";

export { CalloutAction };
export type { CalloutActionProps };
