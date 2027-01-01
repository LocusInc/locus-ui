"use client";

import { useRadioGroupContext } from "../../radio-group/radio-group-context";
import type { RadioRootProps } from "./radio-root";

export function useGroupedRadio(props: RadioRootProps): RadioRootProps {
  const group = useRadioGroupContext();

  if (!group) {
    return props;
  }

  const { onValueChange, appearance, value, defaultValue } = group;
  const option = String(props.value ?? "on");

  function handleCheckedChange(checked: boolean) {
    if (checked) {
      onValueChange?.(option);
    }

    props.onCheckedChange?.(checked);
  }

  return {
    ...props,
    variant: props.variant ?? appearance.variant,
    highContrast: props.highContrast ?? appearance.highContrast,
    size: props.size ?? appearance.size,
    color: props.color ?? appearance.color,
    blur: props.blur ?? appearance.blur,
    opacity: props.opacity ?? appearance.opacity,
    shadow: props.shadow ?? appearance.shadow,
    name: group.name,
    form: group.form ?? props.form,
    disabled: group.disabled || props.disabled,
    required: group.required || props.required,
    checked: value === undefined ? undefined : value === option,
    defaultChecked: value === undefined && defaultValue !== undefined
      ? defaultValue === option
      : undefined,
    onCheckedChange: handleCheckedChange,
  };
}
