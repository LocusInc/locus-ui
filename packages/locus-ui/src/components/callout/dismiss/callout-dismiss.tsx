"use client";

import clsx from "clsx";
import { MouseEvent, ComponentPropsWithoutRef, forwardRef } from "react";
import { Button } from "../../button";
import { useCalloutContext } from "../callout-context";

type CalloutDismissProps = Omit<ComponentPropsWithoutRef<typeof Button>, "type">;

const CalloutDismiss = forwardRef<HTMLButtonElement, CalloutDismissProps>(
  ({ className, children, onClick, variant, size = "sm", ...props }, ref) => {
    const callout = useCalloutContext();

    function handleClick(event: MouseEvent<HTMLButtonElement>) {
      onClick?.(event);

      if (!event.defaultPrevented) {
        callout.dismiss();
      }
    }

    return (
      <Button
        aria-label="Dismiss message"
        {...props}
        ref={ref}
        type="button"
        size={size}
        variant={variant ?? (callout.variant ? "clear" : undefined)}
        className={clsx("callout-dismiss", className)}
        onClick={handleClick}
      >
        {children ?? <span aria-hidden="true">×</span>}
      </Button>
    );
  },
);

CalloutDismiss.displayName = "Callout.Dismiss";

export { CalloutDismiss };
export type { CalloutDismissProps };
