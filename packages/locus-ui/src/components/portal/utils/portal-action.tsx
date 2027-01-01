"use client";

import clsx from "clsx";
import * as React from "react";
import { usePortalContext } from "../portal-context";

export interface PortalActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

/** Compose the child's handlers before the portal's handlers. */
function mergeHandlers(
  child: React.ReactElement<any>,
  props: PortalActionProps,
) {
  const merged = { ...props } as Record<string, any>;

  for (const [key, handler] of Object.entries(props)) {
    const childHandler = child.props[key];

    if (
      /^on[A-Z]/.test(key) &&
      typeof handler === "function" &&
      typeof childHandler === "function"
    ) {
      merged[key] = (event: React.SyntheticEvent) => {
        childHandler(event);
        handler(event);
      };
    }
  }

  return merged;
}

export function createPortalAction(action: "Trigger" | "Close") {
  const isTrigger = action === "Trigger";
  const Action = React.forwardRef<HTMLButtonElement, PortalActionProps>(
    ({ asChild, children, ...props }, forwardedRef) => {
      const { triggerRef, open, modal, contentId, onOpenChange } =
        usePortalContext();
      const child: React.ReactElement<any> | undefined = asChild
        ? React.Children.toArray(children).find(React.isValidElement)
        : undefined;
      const childRef = React.version.startsWith("18.")
        ? (child as { ref?: React.Ref<HTMLElement> } | undefined)?.ref
        : child?.props.ref;

      const setRefs = React.useCallback(
        (node: HTMLButtonElement | null) => {
          if (isTrigger) {
            triggerRef.current = node;
          }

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

      const merged = child ? mergeHandlers(child, props) : props;

      function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
        if (
          props.disabled ||
          child?.props.disabled ||
          String(props["aria-disabled"] ?? child?.props["aria-disabled"]) ===
            "true"
        ) {
          event.preventDefault();

          return;
        }

        const onClick = merged.onClick ?? child?.props.onClick;

        onClick?.(event);

        if (!event.defaultPrevented) {
          onOpenChange?.(isTrigger && !open);
        }
      }

      const actionProps = {
        ...merged,
        ...(isTrigger && {
          "aria-expanded": open,
          "aria-controls": open ? contentId : undefined,
          "aria-haspopup": modal
            ? ("dialog" as const)
            : (props["aria-haspopup"] ?? child?.props["aria-haspopup"]),
        }),
        ref: setRefs,
        onClick: handleClick,
      };

      if (child) {
        return React.cloneElement(child, {
          ...(child.type === "button" && {
            type: child.props.type ?? "button",
          }),
          ...actionProps,
          className: clsx(child.props.className, props.className) || undefined,
          style: { ...child.props.style, ...props.style },
        });
      }

      return (
        <button type="button" {...actionProps}>
          {children}
        </button>
      );
    },
  );

  Action.displayName = `Portal.${action}`;

  return Action;
}
