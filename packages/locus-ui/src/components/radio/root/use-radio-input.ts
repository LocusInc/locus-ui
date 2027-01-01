"use client";

import {
  ComponentPropsWithoutRef,
  ForwardedRef,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";
import type { RadioRootInternalProps } from "./radio-root.props";

type RadioInputProps = ComponentPropsWithoutRef<"input"> &
  Pick<RadioRootInternalProps, "onCheckedChange">;

export function useRadioInput(
  props: RadioInputProps,
  ref: ForwardedRef<HTMLInputElement>,
) {
  const { id, onChange, onCheckedChange, ...nativeProps } = props;
  const generatedId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => inputRef.current!, []);

  // A native form reset bypasses React's change handler.
  useLayoutEffect(() => {
    if (inputRef.current && nativeProps.checked !== undefined) {
      inputRef.current.defaultChecked = nativeProps.checked;
    }
  }, [nativeProps.checked]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (!event.nativeEvent.defaultPrevented) {
      onCheckedChange?.(event.currentTarget.checked);
      onChange?.(event);
    }
  }

  return {
    ...nativeProps,
    ref: inputRef,
    id: id ?? generatedId,
    onChange: handleChange,
  };
}
