"use client";

import {
  ComponentPropsWithoutRef,
  ForwardedRef,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { SwitchRootInternalProps } from "./switch-root.props";

type SwitchInputProps = SwitchRootInternalProps &
  Pick<ComponentPropsWithoutRef<"input">, "id" | "form" | "onChange" | "onClick">;

export function useSwitchInput(
  props: SwitchInputProps,
  ref: ForwardedRef<HTMLInputElement>,
) {
  const {
    id,
    form,
    checked: controlled,
    defaultChecked = false,
    disabled,
    readonly,
    onClick,
    onChange,
    onCheckedChange,
  } = props;
  const generatedId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => inputRef.current!, []);

  const [uncontrolled, setUncontrolled] = useState(defaultChecked);
  const checked = controlled ?? uncontrolled;

  useLayoutEffect(() => {
    const input = inputRef.current;

    if (!input) {
      return;
    }

    input.defaultChecked = controlled ?? defaultChecked;
    const owner = input.form;

    if (!owner || controlled !== undefined) {
      return;
    }

    // Reset restores the native value after the event, without firing change.
    function handleReset(event: Event) {
      queueMicrotask(() => {
        if (!event.defaultPrevented && inputRef.current) {
          setUncontrolled(inputRef.current.checked);
        }
      });
    }

    owner.addEventListener("reset", handleReset);

    return () => owner.removeEventListener("reset", handleReset);
  }, [controlled, defaultChecked, form]);

  return {
    ref: inputRef,
    id: id ?? generatedId,
    checked,
    "aria-readonly": readonly,
    onClick(event: React.MouseEvent<HTMLInputElement>) {
      if (readonly) {
        event.preventDefault();

        return;
      }

      onClick?.(event);
    },
    onChange(event: React.ChangeEvent<HTMLInputElement>) {
      if (readonly || disabled || event.nativeEvent.defaultPrevented) {
        return;
      }

      const next = event.currentTarget.checked;

      if (controlled === undefined) {
        setUncontrolled(next);
      }

      onCheckedChange?.(next);
      onChange?.(event);
    },
  };
}
