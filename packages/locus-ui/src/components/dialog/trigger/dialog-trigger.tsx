"use client";

import { MouseEvent, ComponentPropsWithoutRef, forwardRef } from "react";
import { Button } from "../../button";
import { useDialogContext } from "../dialog-context";

type DialogTriggerProps = ComponentPropsWithoutRef<typeof Button>;

const DialogTrigger = forwardRef<HTMLButtonElement, DialogTriggerProps>(
  ({ onClick, ...props }, ref) => {
    const { open, trigger, setOpen } = useDialogContext();

    function handleClick(event: MouseEvent<HTMLButtonElement>) {
      onClick?.(event);

      if (!event.defaultPrevented) {
        trigger.current = event.currentTarget;
        setOpen(true);
      }
    }

    return (
      <Button
        {...props}
        ref={ref}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={handleClick}
      />
    );
  },
);

DialogTrigger.displayName = "Dialog.Trigger";

export { DialogTrigger };
export type { DialogTriggerProps };
