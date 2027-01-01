"use client";

import clsx from "clsx";
import * as React from "react";
import { BlurProps, ShadowProps, RadiusProps, RoundnessProp } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { useSelectContext } from "../select-context";
import { useComposedRefs } from "../utils/user-composed-refs";
import { SelectValue } from "../value/select-value";
import { SelectTriggerIcon } from "./select-trigger-icon";
import {
  SelectTriggerInternalProps,
  SelectTriggerPropsDefs,
} from "./select-trigger.props";

interface AllSelectTriggerProps
  extends SelectTriggerInternalProps, BlurProps, ShadowProps, RadiusProps, RoundnessProp {}

type SelectTriggerProps = AllSelectTriggerProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    asChild?: boolean;
    children?: React.ReactNode;
  };

const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  (props, forwardedRef) => {
    const { className, style, dataAttrs } = getComponentProps(props, SelectTriggerPropsDefs);
    const context = useSelectContext();
    const { keyboard, disabled, variant } = context;
    const composedRef = useComposedRefs(forwardedRef, context.triggerRef);

    const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
      props.onClick?.(event);

      if (event.defaultPrevented) {
        return;
      }

      event.currentTarget.focus({ preventScroll: true });

      if (keyboard.open) {
        keyboard.close();
      } else {
        keyboard.show();
      }
    };

    const handleKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (event) => {
      props.onKeyDown?.(event);

      if (!event.defaultPrevented) {
        keyboard.onKeyDown(event);
      }
    };

    const handleBlur: React.FocusEventHandler<HTMLButtonElement> = (event) => {
      props.onBlur?.(event);
      keyboard.close();
    };

    return (
      <button
        {...context.ariaProps}
        {...dataAttrs}
        ref={composedRef}
        type="button"
        role="combobox"
        id={context.triggerId}
        aria-expanded={keyboard.open}
        aria-haspopup="listbox"
        aria-controls={keyboard.open ? context.listId : undefined}
        aria-activedescendant={keyboard.active?.id}
        aria-required={context.required || undefined}
        disabled={disabled}
        data-state={keyboard.open ? "open" : "closed"}
        data-disabled={disabled ? "" : undefined}
        data-variant={variant}
        className={clsx("select-trigger", className)}
        style={style}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onFocus={props.onFocus}
        onBlur={handleBlur}
      >
        <SelectValue />
        {variant && <SelectTriggerIcon aria-hidden="true" />}
      </button>
    );
  },
);

SelectTrigger.displayName = "Select.Trigger";

export type { AllSelectTriggerProps, SelectTriggerProps };
export { SelectTrigger };
