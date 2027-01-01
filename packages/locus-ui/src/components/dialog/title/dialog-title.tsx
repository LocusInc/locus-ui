"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { useDialogContext } from "../dialog-context";

type DialogTitleProps = Omit<ComponentPropsWithoutRef<"h2">, "id">;

const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ className, ...props }, ref) => {
    const { id } = useDialogContext();

    return (
      <h2
        {...props}
        ref={ref}
        id={`${id}-title`}
        className={clsx("dialog-title", className)}
      />
    );
  },
);

DialogTitle.displayName = "Dialog.Title";

export { DialogTitle };
export type { DialogTitleProps };
