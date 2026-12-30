"use client";

import clsx from "clsx";
import {
  ComponentPropsWithoutRef,
  forwardRef,
  isValidElement,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  AlignProp,
  AlignPropDef,
  ColorProp,
  MarginPropDefs,
  MarginProps,
  BlurPropDefs,
  ShadowPropDefs,
  OpacityPropDefs,
  BlurProps,
  ShadowProps,
  OpacityProps,
  SizeProp,
  SizePropDef,
} from "../../../props";
import {
  filterChildren,
  matchesComponent,
  WithOptionalStrictChildren,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { useGroupedCheckbox } from "./use-grouped-checkbox";
import { CheckboxContext } from "../checkbox-context";
import {
  CheckboxIndicator,
  CheckboxIndicatorProps,
} from "../indicator/checkbox-indicator";
import { CheckboxLabel, CheckboxLabelProps } from "../label/checkbox-label";
import {
  CheckboxRootInternalProps,
  CheckboxRootPropsDefs,
} from "./checkbox-root.props";

interface AllCheckboxRootProps
  extends
    CheckboxRootInternalProps,
    AlignProp,
    ColorProp,
    MarginProps,
    BlurProps,
    ShadowProps,
    OpacityProps,
    SizeProp {}

const ALLOWED_CHILDREN = [
  CheckboxLabel.displayName!,
  CheckboxIndicator.displayName!,
];

type CheckboxRootProps = AllCheckboxRootProps &
  WithOptionalStrictChildren<
    Omit<
      ComponentPropsWithoutRef<"input">,
      keyof AllCheckboxRootProps | "type" | "readOnly" | "defaultValue"
    >,
    CheckboxLabelProps | CheckboxIndicatorProps
  >;

const CheckboxRoot = forwardRef<HTMLInputElement, CheckboxRootProps>(
  (props, ref) => {
    const { children, color, ...rootProps } = useGroupedCheckbox(props);
    const {
      name,
      size,
      blur,
      opacity,
      variant,
      checked: controlled,
      defaultChecked = false,
      onCheckedChange,
      value,
      disabled,
      required,
      readonly,
      highContrast,
      indeterminate = false,
      className,
      style,
      dataAttrs,
      nativeProps: { id, onChange, onClick, ...nativeProps },
    } = getComponentProps(
      rootProps,
      CheckboxRootPropsDefs,
      AlignPropDef,
      MarginPropDefs,
      BlurPropDefs,
      ShadowPropDefs,
      OpacityPropDefs,
      SizePropDef,
    );

    const generatedId = useId();
    const inputId = id ?? generatedId;
    const inputRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => inputRef.current!, [variant]);

    const [uncontrolled, setUncontrolled] = useState(defaultChecked);
    const checked = controlled ?? uncontrolled;

    useLayoutEffect(() => {
      const input = inputRef.current;
      if (!input) {
        return;
      }

      input.indeterminate = indeterminate;
      input.defaultChecked = controlled ?? defaultChecked;
      const form = input.form;
      if (!form || controlled !== undefined) {
        return;
      }

      // Form reset does not fire a change event. Read the restored state afterward.
      function handleReset(event: Event) {
        queueMicrotask(() => {
          if (!event.defaultPrevented && inputRef.current) {
            setUncontrolled(inputRef.current.checked);
          }
        });
      }

      form.addEventListener("reset", handleReset);
      return () => form.removeEventListener("reset", handleReset);
    }, [controlled, defaultChecked, indeterminate, nativeProps.form, variant]);

    const validChildren = filterChildren(children, ALLOWED_CHILDREN, {
      parentDisplayName: CheckboxRoot.displayName,
      allowedTypes: [CheckboxLabel, CheckboxIndicator],
    });
    const indicator = validChildren.find(
      (child) => isValidElement(child) && matchesComponent(child.type, CheckboxIndicator),
    );
    const labels = validChildren.filter(
      (child) => isValidElement(child) && matchesComponent(child.type, CheckboxLabel),
    );

    return (
      <CheckboxContext.Provider
        value={{
          inputId,
          inputRef,
          checked,
          size,
          color,
          blur,
          opacity,
          variant,
          disabled,
          readonly,
          highContrast,
          indeterminate,
          inputProps: {
            ...nativeProps,
            name,
            value,
            checked,
            required,
            disabled,
            "aria-readonly": readonly,
            onClick(event) {
              if (readonly) {
                event.preventDefault();
                return;
              }
              onClick?.(event);
            },
            onChange(event) {
              if (readonly || disabled || event.nativeEvent.defaultPrevented) {
                return;
              }

              const next = event.currentTarget.checked;
              // Browsers clear the mixed state on activation, even when controlled.
              event.currentTarget.indeterminate = indeterminate;
              if (controlled === undefined) {
                setUncontrolled(next);
              }
              onCheckedChange?.(next);
              onChange?.(event);
            },
          },
        }}
      >
        <div
          className={clsx("checkbox-root", className)}
          style={style}
          {...dataAttrs}
          data-checked={checked || undefined}
        >
          {indicator ?? <CheckboxIndicator />}
          {labels}
        </div>
      </CheckboxContext.Provider>
    );
  },
);
CheckboxRoot.displayName = "Checkbox.Root";

export type { AllCheckboxRootProps, CheckboxRootProps };
export { CheckboxRoot };
