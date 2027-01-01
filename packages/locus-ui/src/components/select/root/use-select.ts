import { useLayoutEffect, useRef, useState } from "react";
import type { SelectOption } from "../utils/select-options";
import { useSelectKeyboard } from "../utils/use-select-keyboard";
import type { SelectRootInternalProps } from "./select-root.props";

export function useSelect(
  { value: controlled, defaultValue = "", onValueChange, required }: SelectRootInternalProps,
  options: Map<string, SelectOption>,
  disabled: boolean,
) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const nativeRef = useRef<HTMLSelectElement>(null);
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const [error, setError] = useState("");
  const selected = options.get(controlled ?? uncontrolled);
  const value = selected?.value ?? "";

  function commit(next: string) {
    if (controlled === undefined) {
      setUncontrolled(next);
    }

    onValueChange?.(next);
  }

  const keyboard = useSelectKeyboard(options, value, commit);

  useLayoutEffect(() => {
    if (disabled) {
      keyboard.close();
    }

    if (disabled || !required || value) {
      setError("");
    }
  }, [disabled, required, value]);

  useLayoutEffect(() => {
    const select = nativeRef.current;
    const form = select?.form;

    if (!select || !form) {
      return;
    }

    // The browser restores defaultSelected after dispatching the reset event.
    const initial = controlled ?? defaultValue;
    const resetValue = options.has(initial) ? initial : "";

    for (const option of Array.from(select.options)) {
      option.defaultSelected = option.value === resetValue;
    }

    select.value = value;

    function reset(event: Event) {
      queueMicrotask(() => {
        if (event.defaultPrevented || !nativeRef.current) {
          return;
        }

        setError("");
        keyboard.close();
        setUncontrolled(defaultValue);
      });
    }

    form.addEventListener("reset", reset);

    return () => form.removeEventListener("reset", reset);
  }, [controlled, defaultValue, options, value]);

  return { triggerRef, nativeRef, value, selected, keyboard, error, setError };
}
