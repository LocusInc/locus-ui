"use client";

import clsx from "clsx";
import {
  Children,
  ComponentPropsWithoutRef,
  forwardRef,
  isValidElement,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  SyntheticEvent,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";
import { matchesComponent } from "../../../utils/filter-children";
import { DialogDescription } from "../description/dialog-description";
import { RadiusPropDefs, RadiusProps, ShadowPropDefs, ShadowProps } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { useDialogContext } from "../dialog-context";
import { DialogContentInternalProps, DialogContentPropDefs } from "./dialog-content.props";

type DialogContentProps = DialogContentInternalProps & RadiusProps & ShadowProps &
  Omit<ComponentPropsWithoutRef<"dialog">, "open">;

function outside(dialog: HTMLDialogElement, x: number, y: number) {
  const rect = dialog.getBoundingClientRect();

  return x < rect.left || x > rect.right || y < rect.top || y > rect.bottom;
}

// Native modality blocks the page, but Tab can still move to browser chrome.
function wrapFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab" || event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) {
    return;
  }

  const dialog = event.currentTarget;
  const controls = Array.from(dialog.querySelectorAll<HTMLElement>(
    "a[href], button, input, select, textarea, summary, iframe, [tabindex], [contenteditable]",
  )).filter((node) =>
    node.tabIndex >= 0 && !node.matches(":disabled") && !node.closest("[inert]") &&
    node.getClientRects().length > 0 && getComputedStyle(node).visibility === "visible",
  );
  const first = controls[0];
  const last = controls[controls.length - 1];

  if (!first || event.target === dialog || event.target === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first)?.focus();
  }
}

const DialogContent = forwardRef<HTMLDialogElement, DialogContentProps>((props, ref) => {
  const { id, open, setOpen, trigger } = useDialogContext();
  const {
    closeOnEscape = DialogContentPropDefs.closeOnEscape.default,
    closeOnBackdrop = DialogContentPropDefs.closeOnBackdrop.default,
    initialFocus,
    fallbackFocus,
    className,
    dataAttrs,
    style,
    nativeProps: { onCancel, onClick, onPointerDown, onClose, onKeyDown, ...rest },
  } = getComponentProps(props, DialogContentPropDefs, RadiusPropDefs, ShadowPropDefs);
  const hasDescription = Children.toArray(rest.children).some((child) =>
    isValidElement(child) && matchesComponent(child.type, DialogDescription),
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backdropPress = useRef(false);
  const focus = useRef({ initialFocus, fallbackFocus });

  useImperativeHandle(ref, () => dialogRef.current!, []);
  useLayoutEffect(() => {
    focus.current = { initialFocus, fallbackFocus };
  });

  useLayoutEffect(() => {
    const dialog = dialogRef.current;

    if (!open || !dialog) {
      return;
    }

    const opener = trigger.current ?? document.activeElement;
    const target = focus.current.initialFocus?.();

    dialog.showModal();

    if (target && dialog.contains(target)) {
      target.focus({ preventScroll: true });
    }

    return () => {
      dialog.close();
      trigger.current = null;

      if (opener instanceof HTMLElement && opener.isConnected && opener !== document.body) {
        opener.focus({ preventScroll: true });
      }

      if (document.activeElement === document.body) {
        focus.current.fallbackFocus?.()?.focus({ preventScroll: true });
      }
    };
  }, [open, trigger]);

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    onKeyDown?.(event);
    wrapFocus(event);
  }

  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    onCancel?.(event);
    const dismiss = closeOnEscape && !event.defaultPrevented;

    event.preventDefault();

    if (dismiss) {
      setOpen(false);
    }
  }

  function handleClose(event: SyntheticEvent<HTMLDialogElement>) {
    onClose?.(event);

    if (open && !event.currentTarget.open) {
      setOpen(false);
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDialogElement>) {
    onPointerDown?.(event);
    backdropPress.current = event.target === event.currentTarget &&
      outside(event.currentTarget, event.clientX, event.clientY);
  }

  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    onClick?.(event);

    if (closeOnBackdrop && backdropPress.current && !event.defaultPrevented &&
      event.target === event.currentTarget && outside(event.currentTarget, event.clientX, event.clientY)) {
      setOpen(false);
    }

    backdropPress.current = false;
  }

  return (
    <dialog
      aria-labelledby={rest["aria-label"] ? undefined : `${id}-title`}
      aria-describedby={hasDescription ? `${id}-description` : undefined}
      {...rest}
      {...dataAttrs}
      ref={dialogRef}
      className={clsx("dialog-content", className)}
      style={style}
      onKeyDown={handleKeyDown}
      onCancel={handleCancel}
      onClose={handleClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
    />
  );
});

DialogContent.displayName = "Dialog.Content";

export { DialogContent };
export type { DialogContentProps };
