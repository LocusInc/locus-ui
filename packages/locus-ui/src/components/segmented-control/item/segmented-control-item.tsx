"use client";

import clsx from "clsx";
import {
  ChangeEvent,
  ComponentPropsWithoutRef,
  forwardRef,
  ReactNode,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { useSegmentedControlContext } from "../segmented-control-context";
import {
  SegmentedControlItemInternalProps,
  SegmentedControlItemPropDefs,
} from "./segmented-control-item.props";

type SegmentedControlItemProps = SegmentedControlItemInternalProps &
  Required<Pick<SegmentedControlItemInternalProps, "value">> &
  Omit<
    ComponentPropsWithoutRef<"input">,
    "type" | "name" | "value" | "checked" | "defaultChecked" | "defaultValue" |
    "size" | "color" | "readOnly" | "children" | "role"
  > & { children: ReactNode };

const SegmentedControlItem = forwardRef<HTMLInputElement, SegmentedControlItemProps>(
  (props, ref) => {
    const { value, icon, count, hideZero, nativeProps, className, style } =
      getComponentProps(props, SegmentedControlItemPropDefs);
    const { children, onChange, ...inputProps } = nativeProps;
    const group = useSegmentedControlContext();
    const checked = group.value === undefined ? undefined : group.value === value;
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => inputRef.current!, []);

    // Native resets must preserve the current controlled selection.
    useLayoutEffect(() => {
      if (checked !== undefined && inputRef.current) {
        inputRef.current.defaultChecked = checked;
      }
    }, [checked]);

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
      if (!event.nativeEvent.defaultPrevented) {
        if (event.currentTarget.checked) {
          group.onValueChange?.(value);
        }

        onChange?.(event);
      }
    }

    return (
      <label
        className={clsx("segmented-control-item", className)}
        data-variant={group.variant}
        style={style}
      >
        <input
          {...inputProps}
          ref={inputRef}
          className="segmented-control-input"
          type="radio"
          name={group.name}
          form={group.form ?? inputProps.form}
          value={value}
          disabled={group.disabled || inputProps.disabled}
          required={group.required || inputProps.required}
          checked={checked}
          defaultChecked={checked === undefined ? group.defaultValue === value : undefined}
          onChange={handleChange}
        />
        <span className="segmented-control-label" data-skeleton="block">
          {icon != null && (
            <span className="segmented-control-icon" aria-hidden="true">{icon}</span>
          )}
          <span>{children}</span>
          {count != null && !(hideZero && count === 0) && (
            <span className="segmented-control-count"> {count}</span>
          )}
        </span>
      </label>
    );
  },
);

SegmentedControlItem.displayName = "SegmentedControl.Item";

export { SegmentedControlItem };
export type { SegmentedControlItemProps };
