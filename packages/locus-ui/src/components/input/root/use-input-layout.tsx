"use client";

import clsx from "clsx";
import {
  Children,
  cloneElement,
  AriaAttributes,
  isValidElement,
  ReactElement,
  ReactNode,
  useId,
} from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  BlurPropDefs,
  ShadowPropDefs,
  OpacityPropDefs,
  BlurProps,
  ShadowProps,
  OpacityProps,
  PaddingPropDefs,
  PaddingProps,
  RadiusPropDefs,
  RadiusProps,
  SizeProp,
  SizePropDef,
} from "../../../props";
import { matchesComponent } from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { InputRootInternalProps, InputRootPropsDefs } from "./input-root.props";
import { InputContext } from "../input-context";
import {
  InputDescription,
  InputDescriptionProps,
} from "../description/input-description";
import { InputError, InputErrorProps } from "../error/input-error";
import { InputLabel, InputLabelProps } from "../label/input-label";

type InputChild =
  | ReactElement<InputLabelProps, typeof InputLabel>
  | ReactElement<InputDescriptionProps, typeof InputDescription>
  | ReactElement<InputErrorProps, typeof InputError>
  | null
  | undefined
  | false;

type InputLayoutProps = InputRootInternalProps &
  ColorProp &
  MarginProps &
  BlurProps &
  ShadowProps &
  OpacityProps &
  PaddingProps &
  RadiusProps &
  SizeProp &
  AriaAttributes & {
    className?: string;
    style?: React.CSSProperties;
    id?: string;
    disabled?: boolean;
    required?: boolean;
    readOnly?: boolean;
    /** Content before the native input, such as an icon or prefix. */
    startSlot?: ReactNode;
    /** Content after the native input, such as a badge or button. */
    endSlot?: ReactNode;
    /** Label, helper text, and validation feedback for this field. */
    children?: InputChild | InputChild[];
  };

function hasContent(children: ReactNode) {
  return Children.toArray(children).some(
    (child) => typeof child !== "string" || child.trim().length > 0,
  );
}

function useInputLayout<T extends InputLayoutProps>(props: T, counter?: ReactNode) {
  const {
    className,
    style,
    dataAttrs,
    variant,
    size,
    nativeProps: { startSlot, endSlot, disabled, readOnly, children, id, ...rest },
  } = getComponentProps(
    props,
    InputRootPropsDefs,
    ColorPropDef,
    MarginPropDefs,
    BlurPropDefs,
    ShadowPropDefs,
    OpacityPropDefs,
    PaddingPropDefs,
    RadiusPropDefs,
    SizePropDef,
  );

  const generatedId = useId();
  const inputId = id ?? generatedId;
  const parts = Children.toArray(children);
  const label = parts.find(
    (child): child is ReactElement<InputLabelProps> =>
      isValidElement<InputLabelProps>(child) &&
      matchesComponent(child.type, InputLabel),
  );
  const description = parts.find(
    (child): child is ReactElement<InputDescriptionProps> =>
      isValidElement<InputDescriptionProps>(child) &&
      matchesComponent(child.type, InputDescription),
  );
  const error = parts.find(
    (child): child is ReactElement<InputErrorProps> =>
      isValidElement<InputErrorProps>(child) &&
      matchesComponent(child.type, InputError),
  );
  const labelPosition = label?.props.position ?? "top";
  const insideLabel = labelPosition === "inside";

  const descriptionId = description?.props.id ?? `${inputId}-description`;
  const errorId = error?.props.id ?? `${inputId}-error`;
  const hasError = hasContent(error?.props.children);
  const invalid = hasError || rest["aria-invalid"];
  const describedBy = new Set(rest["aria-describedby"]?.match(/\S+/g));

  if (hasContent(description?.props.children)) {
    describedBy.add(descriptionId);
  }

  if (hasError) {
    describedBy.add(errorId);
  }

  const counterId = `${inputId}-count`;

  if (counter != null) {
    describedBy.add(counterId);
  }

  const fieldProps = {
    ...rest,
    id: inputId,
    "aria-invalid": invalid,
    "aria-describedby": Array.from(describedBy).join(" ") || undefined,
    className: "input-field",
    disabled,
    readOnly,
  };

  function renderLayout(control: ReactElement) {
    const field = (
      <div
        data-skeleton="block"
        className={clsx("input", className)}
        style={style}
        {...dataAttrs}
        data-size={size}
        data-variant={variant}
        data-disabled={disabled ? true : undefined}
        data-readonly={readOnly ? true : undefined}
        data-invalid={invalid && invalid !== "false" ? true : undefined}
      >
        {startSlot != null && (
          <div className="input-slot" data-side="start">
            {startSlot}
          </div>
        )}
        {insideLabel && label}
        {control}
        {endSlot != null && (
          <div className="input-slot" data-side="end">
            {endSlot}
          </div>
        )}
      </div>
    );

    return (
      <InputContext.Provider
        value={{ inputId, disabled, required: rest.required, variant }}
      >
        <div
          className="input-layout"
          data-variant={variant}
          data-label-position={label ? labelPosition : undefined}
        >
          {!insideLabel && label}
          {field}
          {description && cloneElement(description, { id: descriptionId })}
          {counter != null && (
            <div id={counterId} className="input-description textarea-count" data-skeleton="text">
              {counter}
            </div>
          )}
          {error && cloneElement(error, { id: errorId })}
        </div>
      </InputContext.Provider>
    );
  }

  return { fieldProps, renderLayout };
}

export { useInputLayout };
export type { InputLayoutProps };
