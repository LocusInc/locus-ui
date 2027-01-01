"use client";

import clsx from "clsx";
import * as React from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { scrollItemIntoView } from "../../../utils/scroll-item-into-view";
import { PortalPositionedContext } from "../../portal/portal-context";
import { useComposedRefs } from "../utils/user-composed-refs";
import { useSelectContext } from "../select-context";
import { SelectItemIndicator } from "./select-item-indicator";
import {
  SelectItemInternalProps,
  SelectItemPropDefs,
} from "./select-item.props";

interface AllSelectItemProps extends SelectItemInternalProps {}

type SelectItemProps = AllSelectItemProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
    children?: React.ReactNode;
  };

const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(
  (props, ref) => {
    const context = useSelectContext();
    const { value, className, style, nativeProps } = getComponentProps(
      props,
      SelectItemPropDefs,
    );
    const { keyboard, variant } = context;
    const option = value ? context.options.get(value) : undefined;
    const selected = context.value === value;
    const highlighted = !!option && keyboard.active === option;
    const itemRef = React.useRef<HTMLDivElement>(null);
    const composedRef = useComposedRefs(ref, itemRef);

    const positioned = React.useContext(PortalPositionedContext);

    React.useLayoutEffect(() => {
      const item = itemRef.current;

      if (!positioned || !highlighted || !item) {
        return;
      }

      const viewport = item.closest<HTMLElement>(".select-viewport");

      if (viewport) {
        scrollItemIntoView(viewport, item);
      }
    }, [positioned, highlighted]);

    if (!option) {
      return null;
    }

    const handleClick: React.MouseEventHandler<HTMLDivElement> = (event) => {
      if (option.disabled) {
        return;
      }

      nativeProps.onClick?.(event);

      if (!event.defaultPrevented) {
        keyboard.choose(option.value);
        context.triggerRef.current?.focus({ preventScroll: true });
      }
    };

    const handleMouseMove: React.MouseEventHandler<HTMLDivElement> = (event) => {
      nativeProps.onMouseMove?.(event);

      if (!option.disabled && !highlighted && !event.defaultPrevented) {
        keyboard.setHighlight(option.value);
      }
    };

    return (
      <div
        {...nativeProps}
        ref={composedRef}
        id={option.id}
        role="option"
        aria-label={nativeProps["aria-label"] ?? props.textValue}
        aria-selected={selected}
        aria-disabled={option.disabled || undefined}
        data-variant={variant}
        data-state={selected ? "checked" : "unchecked"}
        data-highlighted={highlighted ? "" : undefined}
        data-disabled={option.disabled ? "" : undefined}
        className={clsx("select-item", className)}
        style={style}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
      >
        {variant && (
          <span className="select-item-mark" aria-hidden="true">
            {selected && <SelectItemIndicator />}
          </span>
        )}
        {nativeProps.children}
      </div>
    );
  },
);

SelectItem.displayName = "Select.Item";

export type { AllSelectItemProps, SelectItemProps };
export { SelectItem };
