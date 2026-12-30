"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, FocusEvent, forwardRef, KeyboardEvent, useId } from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  RadiusPropDefs,
  RadiusProps,
  SizeProp,
  SizePropDef,
} from "../../../props";
import { useSegmentViewport } from "./use-segment-viewport";
import { getComponentProps } from "../../../utils/get-component-props";
import { SegmentedControlContext } from "../segmented-control-context";
import {
  SegmentedControlRootInternalProps,
  SegmentedControlRootPropDefs,
} from "./segmented-control-root.props";

type SegmentedControlRootProps = SegmentedControlRootInternalProps &
  ColorProp & MarginProps & RadiusProps & SizeProp &
  Omit<ComponentPropsWithoutRef<"fieldset">, "color" | "defaultValue" | "role">;

function getEnabledItems(group: HTMLFieldSetElement) {
  return Array.from(
    group.querySelectorAll<HTMLInputElement>(".segmented-control-input:enabled"),
  ).filter((item) => item.tabIndex >= 0 && item.getClientRects().length > 0);
}

const SegmentedControlRoot = forwardRef<HTMLFieldSetElement, SegmentedControlRootProps>(
  (props, ref) => {
    const generatedName = useId();
    const {
      variant,
      value,
      defaultValue,
      onValueChange,
      required,
      className,
      style,
      dataAttrs,
      nativeProps,
    } = getComponentProps(
      props,
      SegmentedControlRootPropDefs,
      MarginPropDefs,
      RadiusPropDefs,
      SizePropDef,
      ColorPropDef,
    );
    const { name = generatedName, children, ...fieldsetProps } = nativeProps;
    const viewportRef = useSegmentViewport(variant, children, value);

    function handleFocus(event: FocusEvent<HTMLFieldSetElement>) {
      fieldsetProps.onFocus?.(event);
      const { currentTarget: group, target, relatedTarget } = event;
      if (
        !relatedTarget || group.contains(relatedTarget) ||
        !target.matches(".segmented-control-input:checked:focus-visible")
      ) {
        return;
      }

      // Browsers enter a radio group at its checked item, skipping earlier tab stops.
      const items = getEnabledItems(group);
      const fromBefore = relatedTarget.compareDocumentPosition(group) & Node.DOCUMENT_POSITION_FOLLOWING;
      const entry = fromBefore ? items[0] : items[items.length - 1];
      entry?.focus();
    }

    function handleKeyDown(event: KeyboardEvent<HTMLFieldSetElement>) {
      fieldsetProps.onKeyDown?.(event);
      const input = event.target;
      if (
        event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        !(input instanceof HTMLInputElement) || !input.matches(".segmented-control-input")
      ) {
        return;
      }

      // Space already activates a native radio. Keep Enter from submitting its form.
      if (event.key === "Enter") {
        event.preventDefault();
        if (!event.repeat && !input.checked) {
          input.click();
        }
        return;
      }

      const group = event.currentTarget;
      const items = getEnabledItems(group);
      const index = items.indexOf(input);
      if (index < 0) {
        return;
      }

      let next: number;
      switch (event.key) {
        case "Tab":
          next = index + (event.shiftKey ? -1 : 1);
          // Let the browser leave the group at either end.
          if (!items[next]) {
            return;
          }
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = items.length - 1;
          break;
        case "ArrowLeft":
        case "ArrowRight":
        case "ArrowUp":
        case "ArrowDown": {
          const rtl = getComputedStyle(group).direction === "rtl";
          const forward = event.key === "ArrowDown" || event.key === (rtl ? "ArrowLeft" : "ArrowRight");
          next = (index + (forward ? 1 : -1) + items.length) % items.length;
          break;
        }
        default:
          return;
      }

      event.preventDefault();
      items[next].focus();
    }

    return (
      <SegmentedControlContext.Provider
        value={{
          name,
          variant,
          form: fieldsetProps.form,
          disabled: fieldsetProps.disabled,
          required,
          value,
          defaultValue,
          onValueChange,
        }}
      >
        <fieldset
          {...fieldsetProps}
          {...dataAttrs}
          data-radius={variant || props.radius ? dataAttrs["data-radius"] : undefined}
          ref={ref}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          role="radiogroup"
          aria-orientation="horizontal"
          aria-required={required}
          className={clsx("segmented-control-root", className)}
          style={style}
        >
          {variant ? (
            <div className="segmented-control-viewport" ref={viewportRef}>
              <div className="segmented-control-track">{children}</div>
            </div>
          ) : children}
        </fieldset>
      </SegmentedControlContext.Provider>
    );
  },
);
SegmentedControlRoot.displayName = "SegmentedControl.Root";

export { SegmentedControlRoot };
export type { SegmentedControlRootProps };
