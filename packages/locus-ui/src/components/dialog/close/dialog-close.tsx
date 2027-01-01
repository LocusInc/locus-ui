"use client";

import { MouseEvent, ComponentPropsWithoutRef, forwardRef } from "react";
import { Button } from "../../button";
import { useDialogContext } from "../dialog-context";

type DialogCloseProps = ComponentPropsWithoutRef<typeof Button>;

const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(
  ({ onClick, ...props }, ref) => {
    const { setOpen } = useDialogContext();

    function handleClick(event: MouseEvent<HTMLButtonElement>) {
      onClick?.(event);

      if (!event.defaultPrevented) {
        setOpen(false);
      }
    }

    return (
      <Button
        {...props}
        ref={ref}
        onClick={handleClick}
      />
    );
  },
);

DialogClose.displayName = "Dialog.Close";

export { DialogClose };
export type { DialogCloseProps };
