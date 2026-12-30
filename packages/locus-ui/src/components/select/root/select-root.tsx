"use client";

import clsx from "clsx";
import {
  ChangeEventHandler,
  FC,
  HTMLAttributes,
  InvalidEvent,
  isValidElement,
  ReactElement,
  useId,
  useMemo,
  useRef,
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
  RadiusPropDefs,
  RadiusProps,
  RoundnessPropDef,
  SizeProp,
  SizePropDef,
} from "../../../props";
import {
  filterChildren,
  matchesComponent,
  WithStrictChildren,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { collectOptions } from "../utils/select-options";
import { useSelect } from "./use-select";
import { SelectContent, SelectContentProps } from "../content/select-content";
import { SelectLabel, SelectLabelProps } from "../label/select-label";
import { SelectContext } from "../select-context";
import { SelectTrigger, SelectTriggerProps } from "../trigger/select-trigger";
import {
  SelectRootInternalProps,
  SelectRootPropsDefs,
} from "./select-root.props";

interface AllSelectRootProps
  extends SelectRootInternalProps,
    ColorProp,
    MarginProps,
    BlurProps,
    ShadowProps,
    OpacityProps,
    RadiusProps,
    SizeProp {}

const ALLOWED_CHILDREN = [
  SelectLabel.displayName!,
  SelectTrigger.displayName!,
  SelectContent.displayName!,
];

type SelectRootProps = AllSelectRootProps &
  WithStrictChildren<
    HTMLAttributes<HTMLSelectElement>,
    SelectLabelProps | SelectTriggerProps | SelectContentProps
  >;

const SelectRoot: FC<SelectRootProps> = (props) => {
  const validChildren = filterChildren(props.children, ALLOWED_CHILDREN, {
    parentDisplayName: SelectRoot.displayName,
    allowedTypes: [SelectLabel, SelectTrigger, SelectContent],
  });

  const trigger = validChildren.find(
    (child): child is ReactElement<SelectTriggerProps> =>
      isValidElement(child) && matchesComponent(child.type, SelectTrigger),
  );
  const label = validChildren.find(
    (child): child is ReactElement<SelectLabelProps> =>
      isValidElement(child) && matchesComponent(child.type, SelectLabel),
  );
  const content = validChildren.find(
    (child): child is ReactElement<SelectContentProps> =>
      isValidElement(child) && matchesComponent(child.type, SelectContent),
  );
  const triggerProps = trigger?.props;
  const inside = label?.props.position === "inside";
  const disabled = !!(props.disabled || triggerProps?.disabled);
  const {
    ariaProps,
    className,
    color,
    dataAttrs,
    opacity,
    style,
    required = false,
    placeholder,
    variant,
    name,
  } = getComponentProps(
    {
      ...props,
      blur: triggerProps?.blur ?? props.blur,
      shadow: triggerProps?.shadow ?? props.shadow,
    },
    SelectRootPropsDefs,
    ColorPropDef,
    MarginPropDefs,
    BlurPropDefs,
    ShadowPropDefs,
    OpacityPropDefs,
    RadiusPropDefs,
    RoundnessPropDef,
    SizePropDef,
  );

  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerId = triggerProps?.id ?? props.id ?? `${id}-trigger`;
  const labelId = label ? label.props.id ?? `${id}-label` : undefined;
  const listId = content?.props.id ?? `${id}-listbox`;
  const errorId = `${id}-error`;
  const children = content?.props.children;
  const options = useMemo(() => collectOptions(children, listId), [children, listId]);
  const { value, selected, keyboard, triggerRef, nativeRef, error, setError } =
    useSelect(props, options, disabled);
  const accessible = { ...ariaProps, ...getComponentProps(triggerProps ?? {}).ariaProps };
  if (!accessible["aria-label"] && !accessible["aria-labelledby"]) {
    accessible["aria-labelledby"] = labelId;
  }
  if (error) {
    accessible["aria-invalid"] = true;
    accessible["aria-describedby"] = [accessible["aria-describedby"], errorId]
      .filter(Boolean).join(" ");
  }

  const handleChange: ChangeEventHandler<HTMLSelectElement> = (event) => {
    keyboard.choose(event.currentTarget.value);
  };

  const handleInvalid = (event: InvalidEvent<HTMLSelectElement>) => {
    event.preventDefault();
    const select = event.currentTarget;
    setError(select.validationMessage);

    if (!select.form || select.form.querySelector(":invalid") === select) {
      triggerRef.current?.focus();
    }
  };

  return (
    <SelectContext.Provider
      value={{
        ariaProps: accessible,
        color,
        blur: props.blur,
        shadow: props.shadow,
        size: props.size,
        opacity,
        value,
        displayValue: selected?.children,
        rootRef,
        triggerRef,
        inside,
        variant,
        disabled,
        required,
        placeholder,
        labelId,
        triggerId,
        listId,
        options,
        keyboard,
      }}
    >
      <div
        ref={rootRef}
        className={clsx("select-root", className)}
        style={style}
        data-state={inside ? (keyboard.open ? "open" : "closed") : undefined}
        data-disabled={disabled ? "" : undefined}
        {...dataAttrs}
      >
        {label}
        {trigger}
        {content}
        <select
          ref={nativeRef}
          hidden
          tabIndex={-1}
          name={name}
          disabled={disabled}
          required={required}
          value={value}
          onChange={handleChange}
          onInvalid={handleInvalid}
        >
          <option value="">{placeholder}</option>
          {Array.from(options.values(), (option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.text}
            </option>
          ))}
        </select>
      </div>
      {error && (
        <span id={errorId} role="alert" data-skeleton="text">
          {error}
        </span>
      )}
    </SelectContext.Provider>
  );
};
SelectRoot.displayName = "Select.Root";

export type { AllSelectRootProps, SelectRootProps };
export { SelectRoot };
