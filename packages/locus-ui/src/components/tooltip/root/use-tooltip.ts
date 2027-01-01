"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useControllableState } from "../../../utils/use-controllable-state";
import type { TooltipRootInternalProps } from "./tooltip-root.props";

export function useTooltip({
  open: controlled,
  defaultOpen = false,
  onOpenChange,
  delay = 300,
  closeDelay = 100,
  openOnHover = true,
  openOnFocus = true,
  openOnClick = false,
}: TooltipRootInternalProps) {
  const [open, setOpen] = useControllableState({
    value: controlled,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const focused = useRef(false);
  const hovered = useRef(false);
  const clicked = useRef(false);
  const [pending, setPending] = useState<"open" | "close" | null>(null);

  const changeOpen = useCallback(
    (next: boolean) => {
      setPending(null);

      if (open !== next) {
        setOpen(next);
      }
    },
    [open, setOpen],
  );

  const dismiss = useCallback(() => {
    clicked.current = false;
    focused.current = false;
    hovered.current = false;
    changeOpen(false);
  }, [changeOpen]);

  useEffect(() => {
    if (!open) {
      clicked.current = false;
      focused.current = false;
      hovered.current = false;
    }
  }, [open]);

  useEffect(() => {
    if (!pending) {
      return;
    }

    const next = pending === "open";

    if (open === next) {
      setPending(null);

      return;
    }

    const timer = setTimeout(() => changeOpen(next), next ? delay : closeDelay);

    return () => clearTimeout(timer);
  }, [pending, open, delay, closeDelay, changeOpen]);

  useEffect(() => {
    if (!open && !pending) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        // Dismiss this tooltip before an enclosing menu or portal handles Escape.
        if (open) {
          event.preventDefault();
          event.stopPropagation();
        }

        dismiss();
      }
    }

    function handleOutside(event: PointerEvent) {
      const target = event.target as Node;

      if (
        !triggerRef.current?.contains(target) &&
        !contentRef.current?.contains(target)
      ) {
        dismiss();
      }
    }

    document.addEventListener("keydown", handleEscape, true);
    document.addEventListener("pointerdown", handleOutside, true);

    return () => {
      document.removeEventListener("keydown", handleEscape, true);
      document.removeEventListener("pointerdown", handleOutside, true);
    };
  }, [open, pending, dismiss]);

  function enter() {
    if (openOnHover) {
      hovered.current = true;
      setPending(open ? null : "open");
    }
  }

  function leave() {
    if (!hovered.current) {
      return;
    }

    hovered.current = false;

    if (!focused.current && !clicked.current) {
      setPending(open ? "close" : null);
    }
  }

  function focus() {
    if (openOnFocus) {
      focused.current = true;
      changeOpen(true);
    }
  }

  function blur() {
    focused.current = false;
    clicked.current = false;

    if (!hovered.current) {
      changeOpen(false);
    }
  }

  function click() {
    if (!openOnClick) {
      return;
    }

    if (open) {
      dismiss();
    } else {
      clicked.current = true;
      changeOpen(true);
    }
  }

  return { open, triggerRef, contentRef, enter, leave, focus, blur, click };
}
