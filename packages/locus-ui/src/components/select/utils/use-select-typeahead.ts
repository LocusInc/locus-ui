import { useRef } from "react";
import type { SelectOption } from "./select-options";

export function useSelectTypeahead() {
  const buffer = useRef({ text: "", time: 0 });

  function search(key: string, options: SelectOption[], index: number) {
    const now = Date.now();
    const previous = now - buffer.current.time < 500 ? buffer.current.text : "";
    const letter = key.toLocaleLowerCase();
    const text = previous === letter ? letter : previous + letter;

    buffer.current = { text, time: now };

    // Continue matching the current option for a prefix, cycle for repeated letters.
    const start = Math.max(0, index + (text === letter ? 1 : 0));

    for (let offset = 0; offset < options.length; offset++) {
      const option = options[(start + offset) % options.length];

      if (option.text.toLocaleLowerCase().startsWith(text)) {
        return option;
      }
    }
  }

  function reset() {
    buffer.current.text = "";
  }

  return { search, reset };
}
