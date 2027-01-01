"use client";

import { ForwardedRef, useImperativeHandle, useLayoutEffect, useRef, useState } from "react";
import type { CheckBoxGroupRootInternalProps } from "./checkbox-group-root.props";

const emptySelection: readonly string[] = [];

export function useCheckBoxGroupValue(
  { value, defaultValue = emptySelection, onValueChange, form }:
    CheckBoxGroupRootInternalProps & { form?: string },
  ref: ForwardedRef<HTMLFieldSetElement>,
) {
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);

  useImperativeHandle(ref, () => fieldsetRef.current!, []);

  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const selection = value ?? uncontrolled;
  const controlled = value !== undefined;

  useLayoutEffect(() => {
    const owner = fieldsetRef.current?.form;

    if (!owner || controlled) {
      return;
    }

    // Wait until all reset handlers have had a chance to cancel the reset.
    function handleReset(event: Event) {
      setTimeout(() => {
        if (!event.defaultPrevented) {
          setUncontrolled(defaultValue);
        }
      });
    }

    owner.addEventListener("reset", handleReset);

    return () => owner.removeEventListener("reset", handleReset);
  }, [controlled, defaultValue, form]);

  function onCheckedChange(option: string, checked: boolean) {
    const next = checked
      ? [...selection, option]
      : selection.filter((item) => item !== option);

    if (!controlled) {
      setUncontrolled(next);
    }

    onValueChange?.(next);
  }

  return { fieldsetRef, selection, onCheckedChange };
}
