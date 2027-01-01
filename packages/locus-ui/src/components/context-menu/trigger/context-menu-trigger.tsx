"use client";

import clsx from "clsx";
import {
  ComponentPropsWithoutRef,
  forwardRef,
  KeyboardEvent,
  MouseEvent,
  useCallback,
} from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { useDropdownContext } from "../../dropdown/dropdown-context";
import { MenuOffset, useContextMenuPosition } from "../context-menu-context";
import { ContextMenuTriggerInternalProps, ContextMenuTriggerPropDefs } from "./context-menu-trigger.props";

type ContextMenuTriggerProps = ContextMenuTriggerInternalProps & ComponentPropsWithoutRef<"div">;

const ContextMenuTrigger = forwardRef<HTMLDivElement, ContextMenuTriggerProps>(
  (props, ref) => {
    const {
      disabled,
      className,
      style,
      nativeProps: { onContextMenu, onKeyDown, tabIndex = 0, ...rest },
    } = getComponentProps(props, ContextMenuTriggerPropDefs);
    const { triggerRef, triggerId, contentId, open, onOpenChange, variant } = useDropdownContext();
    const { setOffset } = useContextMenuPosition();

    const setRefs = useCallback((node: HTMLDivElement | null) => {
      triggerRef.current = node;

      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    }, [ref, triggerRef]);

    function show(offset: MenuOffset | null) {
      setOffset(offset);

      if (!open) {
        onOpenChange(true);
      }
    }

    function handleContextMenu(event: MouseEvent<HTMLDivElement>) {
      onContextMenu?.(event);

      if (disabled || event.defaultPrevented) {
        return;
      }

      event.preventDefault();
      const rect = event.currentTarget.getBoundingClientRect();

      // The portal measures offsets from the trigger's bottom left corner.
      show({ x: event.clientX - rect.left, y: event.clientY - rect.bottom });
    }

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
      onKeyDown?.(event);

      if (disabled || event.defaultPrevented || event.target !== event.currentTarget) {
        return;
      }

      if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {
        event.preventDefault();
        show(null);
      }
    }

    return (
      <div
        role="group"
        {...rest}
        ref={setRefs}
        id={triggerId}
        className={clsx("context-menu-trigger", className)}
        style={style}
        data-variant={variant}
        data-state={open ? "open" : "closed"}
        tabIndex={disabled ? -1 : tabIndex}
        aria-disabled={disabled || undefined}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? contentId : undefined}
        onContextMenu={handleContextMenu}
        onKeyDown={handleKeyDown}
      />
    );
  },
);

ContextMenuTrigger.displayName = "ContextMenu.Trigger";

export { ContextMenuTrigger };
export type { ContextMenuTriggerProps };
