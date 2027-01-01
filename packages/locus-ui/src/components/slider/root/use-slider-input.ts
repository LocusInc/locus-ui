"use client";

import {
  ChangeEvent,
  ForwardedRef,
  KeyboardEvent,
  PointerEvent,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { SliderRootProps } from "./slider-root";

const adjustmentKeys = new Set([
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Home",
  "End",
  "PageUp",
  "PageDown",
]);

function decimalPlaces(value: number) {
  const [number, exponent = "0"] = String(value).split("e");

  return Math.max(0, (number.split(".")[1]?.length ?? 0) - Number(exponent));
}

export function useSliderInput(
  props: SliderRootProps,
  ref: ForwardedRef<HTMLInputElement>,
) {
  const {
    min = 0,
    value,
    defaultValue = min,
    disabled,
    readonly,
    form,
    onValueChange,
    onChange,
    onPointerDown,
    onKeyDown,
    getValueText,
  } = props;
  const max = Math.max(min, props.max ?? 100);
  const step = props.step && props.step > 0 ? props.step : 1;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const inputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => inputRef.current!, []);

  // Round to a valid step before formatting the value or positioning the thumb.
  const precision = Math.min(
    100,
    Math.max(decimalPlaces(min), decimalPlaces(step)),
  );
  const lastStep = Math.floor((max - min) / step + 1e-10);
  const index = Math.round(((value ?? uncontrolled) - min) / step + 1e-10);
  const current = Number(
    (min + Math.max(0, Math.min(index, lastStep)) * step).toFixed(precision),
  );
  const position = max > min ? (current - min) / (max - min) : 0;

  useLayoutEffect(() => {
    // React mirrors value to defaultValue on updates. Preserve the reset target.
    if (inputRef.current) {
      inputRef.current.defaultValue = String(value ?? defaultValue);
    }
  });

  useLayoutEffect(() => {
    const owner = inputRef.current?.form;

    if (!owner || value !== undefined) {
      return;
    }

    function handleReset(event: Event) {
      queueMicrotask(() => {
        if (!event.defaultPrevented && inputRef.current) {
          setUncontrolled(inputRef.current.valueAsNumber);
        }
      });
    }

    owner.addEventListener("reset", handleReset);

    return () => owner.removeEventListener("reset", handleReset);
  }, [value, form]);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);

    // Native key repeat handles held arrows, including RTL and range limits.
    if (readonly && adjustmentKeys.has(event.key)) {
      event.preventDefault();
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLInputElement>) {
    onPointerDown?.(event);

    if (readonly && !event.defaultPrevented) {
      event.preventDefault();
      event.currentTarget.focus();
    }
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (readonly || disabled) {
      return;
    }

    const next = event.currentTarget.valueAsNumber;

    if (value === undefined) {
      setUncontrolled(next);
    }

    onValueChange?.(next);
    onChange?.(event);
  }

  return {
    position,
    input: {
      ref: inputRef,
      min,
      max,
      step,
      value: current,
      disabled,
      "aria-readonly": readonly,
      "aria-valuetext": props["aria-valuetext"] ?? getValueText?.(current),
      onKeyDown: handleKeyDown,
      onPointerDown: handlePointerDown,
      onChange: handleChange,
    },
  };
}
