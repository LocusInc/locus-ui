"use client";

import clsx from "clsx";
import { forwardRef, useEffect } from "react";
import { DropdownContent, DropdownContentProps } from "../../dropdown/content/dropdown-content";
import { useDropdownContext } from "../../dropdown/dropdown-context";
import { useContextMenuPosition } from "../context-menu-context";

type ContextMenuContentProps = Omit<DropdownContentProps, "mode" | "side" | "align" | "sideOffset" | "alignOffset">;

const ContextMenuContent = forwardRef<HTMLDivElement, ContextMenuContentProps>(
  ({ className, ...props }, ref) => {
    const { open } = useDropdownContext();
    const { offset, setOffset } = useContextMenuPosition();

    useEffect(() => {
      if (!open) {
        setOffset(null);
      }
    }, [open, setOffset]);

    return (
      <DropdownContent
        {...props}
        ref={ref}
        className={clsx("context-menu-content", className)}
        mode="menu"
        side="bottom"
        align="start"
        sideOffset={offset ? String(Math.round(offset.y)) : undefined}
        alignOffset={offset ? String(Math.round(offset.x)) : undefined}
      />
    );
  },
);

ContextMenuContent.displayName = "ContextMenu.Content";

export { ContextMenuContent };
export type { ContextMenuContentProps };
