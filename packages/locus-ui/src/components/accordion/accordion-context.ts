"use client";

import React from "react";
import type { HeadingLevel } from "./root/accordion-root.props";

export interface AccordionContextValue {
  value: string | string[] | null;
  setValue: (value: string | string[] | null) => void;
  variant?: string;
  multiple?: boolean;
  headingLevel: HeadingLevel;
}

export const AccordionContext =
  React.createContext<AccordionContextValue | null>(null);

export function useAccordionContext() {
  const context = React.useContext(AccordionContext);

  if (!context) {
    throw new Error(
      "Accordion components must be used within an Accordion.Root",
    );
  }

  return context;
}

interface AccordionItemContextValue {
  open: boolean;
  triggerId: string;
  contentId: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  toggle: () => void;
}

export const AccordionItemContext =
  React.createContext<AccordionItemContextValue | null>(null);

export function useAccordionItemContext() {
  const context = React.useContext(AccordionItemContext);

  if (!context) {
    throw new Error("Accordion.Header and Accordion.Content require Accordion.Item");
  }

  return context;
}
