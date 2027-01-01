"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";

type DialogActionsProps = ComponentPropsWithoutRef<"div">;

const DialogActions = forwardRef<HTMLDivElement, DialogActionsProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        {...props}
        ref={ref}
        className={clsx("dialog-actions", className)}
      />
    );
  },
);

DialogActions.displayName = "Dialog.Actions";

export { DialogActions };
export type { DialogActionsProps };
