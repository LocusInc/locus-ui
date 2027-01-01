"use client";

import { ReactNode, useCallback, useEffect, useId, useRef, useState } from "react";
import { useControllableState } from "../../utils/use-controllable-state";
import { DropdownContentMode, DropdownContext, useOptionalDropdownContext } from "./dropdown-context";
import type { DropdownRootInternalProps } from "./root/dropdown-root.props";

type MenuProviderProps = DropdownRootInternalProps & {
  children: ReactNode;
  mode?: DropdownContentMode;
  triggerId?: string;
  contentId?: string;
};

/** Shared focus, dismissal and selection state for dropdowns and context menus. */
export function MenuProvider({
  children,
  variant,
  size,
  open: openProp,
  defaultOpen,
  onOpenChange,
  mode = "menu",
  triggerId,
  contentId,
}: MenuProviderProps) {
  const parentDropdown = useOptionalDropdownContext();
  const generatedTreeId = useId();
  const treeId = parentDropdown?.treeId ?? generatedTreeId;
  const inheritedVariant = variant ?? parentDropdown?.variant;

  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen ?? false,
    onChange: onOpenChange,
  });

  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const initialFocus = useRef<"first" | "last">("first");
  const [activeId, setActiveId] = useState<string | null>(null);

  const close = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  function closeTree(restoreFocus = true) {
    close();

    if (parentDropdown) {
      parentDropdown.closeTree(restoreFocus);
    } else if (restoreFocus) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  }

  useEffect(() => {
    if (!open) {
      initialFocus.current = "first";
      setActiveId(null);

      return;
    }

    function handleOutside(event: PointerEvent) {
      const target = event.target;

      if (
        target instanceof Element &&
        !target.closest(`[data-dropdown-tree="${treeId}"]`)
      ) {
        close();
      }
    }

    document.addEventListener("pointerdown", handleOutside, true);

    return () =>
      document.removeEventListener("pointerdown", handleOutside, true);
  }, [open, close, treeId]);

  const parentContent = parentDropdown?.contentRef;

  useEffect(() => {
    const menu = parentContent?.current;

    if (!open || !menu) {
      return;
    }

    function handleParentFocus(event: FocusEvent) {
      if (!triggerRef.current?.contains(event.target as Node)) {
        close();
      }
    }

    menu.addEventListener("focusin", handleParentFocus);

    return () => menu.removeEventListener("focusin", handleParentFocus);
  }, [open, parentContent, close]);

  const contextValue = {
    treeId,
    variant: inheritedVariant,
    size: size ?? parentDropdown?.size,
    open,
    onOpenChange: setOpen,
    close,
    closeTree,
    parentDropdown,
    triggerRef,
    contentRef,
    mode,
    triggerId: triggerId ?? `${generatedTreeId}-trigger`,
    contentId: contentId ?? `${generatedTreeId}-content`,
    initialFocus,
    activeId,
    setActiveId,
  };

  return (
    <DropdownContext.Provider value={contextValue}>
      {children}
    </DropdownContext.Provider>
  );
}
