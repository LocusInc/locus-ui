"use client";

import { createContext, RefObject, useContext } from "react";

interface DialogContextValue {
  id: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  trigger: RefObject<HTMLButtonElement | null>;
}

export const DialogContext = createContext<DialogContextValue | null>(null);

export function useDialogContext() {
  const context = useContext(DialogContext);

  if (!context) {
    throw new Error("Dialog parts must be inside Dialog.Root.");
  }

  return context;
}
