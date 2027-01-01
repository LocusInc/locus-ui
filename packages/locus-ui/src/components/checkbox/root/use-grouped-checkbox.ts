"use client";

import { useCheckBoxGroupContext } from "../../checkbox-group/checkbox-group-context";
import type { CheckboxRootProps } from "./checkbox-root";

export function useGroupedCheckbox(props: CheckboxRootProps): CheckboxRootProps {
  const group = useCheckBoxGroupContext();

  if (!group) {
    return props;
  }

  const { onCheckedChange, appearance } = group;
  const option = props.value ?? "on";

  function handleCheckedChange(checked: boolean) {
    onCheckedChange(option, checked);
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
    name: group.name ?? props.name,
    form: group.form ?? props.form,
    disabled: group.disabled || props.disabled,
    readonly: group.readonly || props.readonly,
    checked: group.value.includes(option),
    defaultChecked: undefined,
    onCheckedChange: handleCheckedChange,
  };
}
