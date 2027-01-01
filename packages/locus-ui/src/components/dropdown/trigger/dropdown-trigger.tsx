"use client";

import clsx from "clsx";
import {
  ButtonHTMLAttributes,
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  KeyboardEvent,
  MouseEvent,
  ReactElement,
  useCallback,
  version,
} from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { DropdownContext, useDropdownContext } from "../dropdown-context";
import { focusContent, submenuKey } from "../utils/dropdown-focus";
import {
  DropdownTriggerInternalProps,
  DropdownTriggerPropsDefs,
} from "./dropdown-trigger.props";

/**
 * Props shared by Dropdown.Trigger, including support for rendering the trigger
 * behavior onto a child element.
 */
interface AllDropdownTriggerProps
  extends
  DropdownTriggerInternalProps,
  ButtonHTMLAttributes<HTMLButtonElement> {}

/**
 * Props for the dropdown trigger button or child trigger element.
 */
type DropdownTriggerProps = AllDropdownTriggerProps;

/**
 * Toggles the dropdown open state and anchors portal content to the trigger.
 */
const DropdownTrigger = forwardRef<HTMLButtonElement, DropdownTriggerProps>(
  (props, forwardedRef) => {
    const {
      asChild,
      children,
      dataAttrs,
      style,
      onClick,
      onKeyDown,
      onMouseEnter,
      ...rest
    } = getComponentProps(props, DropdownTriggerPropsDefs);

    const context = useDropdownContext();
    const { triggerRef, parentDropdown, open, mode } = context;
    const child = asChild
      ? (Children.toArray(children).find(isValidElement) as
          | ReactElement<any>
          | undefined)
      : undefined;
    const childRef = version.startsWith("18.")
      ? (child as { ref?: React.Ref<HTMLElement> } | undefined)?.ref
      : child?.props.ref;
    const disabled =
      rest.disabled ||
      child?.props.disabled ||
      String(rest["aria-disabled"] ?? child?.props["aria-disabled"]) === "true";

    const setRefs = useCallback(
      (node: HTMLButtonElement | null) => {
        triggerRef.current = node;

        for (const ref of [forwardedRef, childRef]) {
          if (typeof ref === "function") {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }
      },
      [triggerRef, forwardedRef, childRef],
    );

    function show(edge: "first" | "last") {
      if (open && context.contentRef.current) {
        focusContent(context.contentRef.current, mode, edge);
      } else {
        context.initialFocus.current = edge;
        context.onOpenChange(true);
      }
    }

    function handleClick(event: MouseEvent<HTMLButtonElement>) {
      if (disabled) {
        event.preventDefault();

        return;
      }

      child?.props.onClick?.(event);
      onClick?.(event);

      if (event.defaultPrevented) {
        return;
      }

      if (open && !parentDropdown) {
        context.close();
      } else {
        show("first");
      }
    }

    function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
      if (disabled) {
        return;
      }

      child?.props.onKeyDown?.(event);
      onKeyDown?.(event);

      if (event.defaultPrevented) {
        return;
      }

      const { key } = event;
      const arrow = parentDropdown
        ? key === submenuKey(event.currentTarget)
        : key === "ArrowDown" || key === "ArrowUp";

      if (key === "Escape" && open) {
        event.preventDefault();
        event.stopPropagation();
        context.close();
      } else if (
        key === "Enter" ||
        key === " " ||
        (mode === "menu" && arrow) ||
        (open && key === "Tab" && !event.shiftKey)
      ) {
        event.preventDefault();
        show(key === "ArrowUp" ? "last" : "first");
      }
    }

    function handleMouseEnter(event: MouseEvent<HTMLButtonElement>) {
      if (disabled) {
        return;
      }

      child?.props.onMouseEnter?.(event);
      onMouseEnter?.(event);

      if (parentDropdown && !open && !event.defaultPrevented) {
        show("first");
      }
    }

    const triggerProps = {
      ...(child?.type === "button"
        ? { type: child.props.type ?? "button" }
        : {}),
      ...dataAttrs,
      ...rest,
      ref: setRefs,
      id: context.triggerId,
      "aria-expanded": open,
      "aria-controls": open ? context.contentId : undefined,
      "aria-haspopup":
        mode === "menu"
          ? ("menu" as const)
          : (rest["aria-haspopup"] ?? child?.props["aria-haspopup"]),
      "data-dropdown-trigger": true,
      "data-dropdown-variant": context.variant,
      "data-dropdown-tree": context.treeId,
      "data-state": open ? "open" : "closed",
      className: clsx(child?.props.className, rest.className) || undefined,
      style: { ...child?.props.style, ...style },
      onClick: handleClick,
      onKeyDown: handleKeyDown,
      onMouseEnter: handleMouseEnter,
    };

    if (child) {
      const trigger = cloneElement(child, triggerProps);

      // A submenu trigger is an item in the outer menu.
      return parentDropdown ? (
        <DropdownContext.Provider value={parentDropdown}>
          {trigger}
        </DropdownContext.Provider>
      ) : (
        trigger
      );
    }

    return (
      <button type="button" {...triggerProps}>
        {children}
      </button>
    );
  },
);

DropdownTrigger.displayName = "Dropdown.Trigger";

export type { AllDropdownTriggerProps, DropdownTriggerProps };
export { DropdownTrigger };
