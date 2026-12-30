"use client";

import { ReactNode, useId, useRef } from "react";
import { useControllableState } from "../../../utils/use-controllable-state";
import { DialogContext } from "../dialog-context";
import { DialogRootInternalProps, DialogRootPropDefs } from "./dialog-root.props";

type DialogRootProps = DialogRootInternalProps & { children: ReactNode };

function DialogRoot({
  children,
  open: value,
  defaultOpen = DialogRootPropDefs.defaultOpen.default,
  onOpenChange,
}: DialogRootProps) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useControllableState<boolean>({
    value,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  return (
    <DialogContext.Provider value={{ id, open, setOpen, trigger }}>
      {children}
    </DialogContext.Provider>
  );
}

DialogRoot.displayName = "Dialog.Root";

export { DialogRoot };
export type { DialogRootProps };
