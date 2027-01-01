"use client";

import clsx from "clsx";
import {
  ButtonHTMLAttributes,
  Children,
  cloneElement,
  FocusEvent,
  forwardRef,
  isValidElement,
  MouseEvent,
  PointerEvent,
  ReactElement,
  Ref,
  useCallback,
  version,
} from "react";
import { useTooltipContext } from "../tooltip-context";
import { TooltipTriggerInternalProps } from "./tooltip-trigger.props";

export interface TooltipTriggerProps
  extends
  TooltipTriggerInternalProps,
  ButtonHTMLAttributes<HTMLButtonElement> {}

const TooltipTrigger = forwardRef<HTMLButtonElement, TooltipTriggerProps>(
  (props, ref) => {
    const {
      asChild,
      children,
      onPointerEnter,
      onPointerLeave,
      onFocus,
      onBlur,
      onClick,
      className,
      style,
      ...rest
    } = props;
    const context = useTooltipContext();
    const { triggerRef } = context;
    const child = asChild
      ? (Children.toArray(children).find(isValidElement) as
          ReactElement<any> | undefined)
      : undefined;
    const childProps = child?.props;
    // React 19 exposes refs on props and warns on element.ref access.
    const childRef = version.startsWith("18.")
      ? (child as { ref?: Ref<HTMLElement> } | undefined)?.ref
      : childProps?.ref;

    const setRefs = useCallback(
      (node: HTMLButtonElement | null) => {
        triggerRef.current = node;

        for (const target of [ref, childRef]) {
          if (typeof target === "function") {
            target(node);
          } else if (target) {
            target.current = node;
          }
        }
      },
      [ref, childRef, triggerRef],
    );

    function handlePointerEnter(event: PointerEvent<HTMLButtonElement>) {
      childProps?.onPointerEnter?.(event);
      onPointerEnter?.(event);

      if (!event.defaultPrevented && event.pointerType !== "touch") {
        context.enter();
      }
    }

    function handlePointerLeave(event: PointerEvent<HTMLButtonElement>) {
      childProps?.onPointerLeave?.(event);
      onPointerLeave?.(event);

      if (!event.defaultPrevented && event.pointerType !== "touch") {
        context.leave();
      }
    }

    function handleFocus(event: FocusEvent<HTMLButtonElement>) {
      childProps?.onFocus?.(event);
      onFocus?.(event);

      if (
        !event.defaultPrevented &&
        event.currentTarget.matches(":focus-visible")
      ) {
        context.focus();
      }
    }

    function handleBlur(event: FocusEvent<HTMLButtonElement>) {
      childProps?.onBlur?.(event);
      onBlur?.(event);

      if (!event.defaultPrevented) {
        context.blur();
      }
    }

    function handleClick(event: MouseEvent<HTMLButtonElement>) {
      childProps?.onClick?.(event);
      onClick?.(event);

      if (!event.defaultPrevented) {
        context.click();
      }
    }

    const descriptions = [
      childProps?.["aria-describedby"],
      rest["aria-describedby"],
      context.contentId,
    ]
      .filter(Boolean)
      .join(" ")
      .split(/\s+/);
    const triggerProps = {
      ...rest,
      ref: setRefs,
      "aria-describedby": [...new Set(descriptions)].join(" ") || undefined,
      className: clsx(childProps?.className, className) || undefined,
      style: { ...childProps?.style, ...style },
      onPointerEnter: handlePointerEnter,
      onPointerLeave: handlePointerLeave,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onClick: handleClick,
    };

    if (child) {
      return cloneElement(child, {
        ...(child.type === "button"
          ? { type: childProps.type ?? "button" }
          : {}),
        ...triggerProps,
      });
    }

    return (
      <button type="button" {...triggerProps}>
        {children}
      </button>
    );
  },
);

TooltipTrigger.displayName = "Tooltip.Trigger";

export { TooltipTrigger };
