"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { useDialogContext } from "../dialog-context";

type DialogDescriptionProps = Omit<ComponentPropsWithoutRef<"p">, "id">;

const DialogDescription = forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  ({ className, ...props }, ref) => {
    const { id } = useDialogContext();

    return (
      <p
        {...props}
        ref={ref}
        id={`${id}-description`}
        className={clsx("dialog-description", className)}
      />
    );
  },
);

DialogDescription.displayName = "Dialog.Description";

export { DialogDescription };
export type { DialogDescriptionProps };
