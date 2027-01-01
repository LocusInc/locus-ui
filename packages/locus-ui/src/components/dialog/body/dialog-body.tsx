"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";

type DialogBodyProps = ComponentPropsWithoutRef<"div">;

const DialogBody = forwardRef<HTMLDivElement, DialogBodyProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        {...props}
        ref={ref}
        className={clsx("dialog-body", className)}
      />
    );
  },
);

DialogBody.displayName = "Dialog.Body";

export { DialogBody };
export type { DialogBodyProps };
