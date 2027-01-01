import { useCallback, useRef } from "react";

export function useDropdownTypeahead() {
  const buffer = useRef({ text: "", time: 0 });

  function search(key: string, items: HTMLElement[], index: number) {
    const now = Date.now();
    const previous = now - buffer.current.time < 500 ? buffer.current.text : "";
    const letter = key.toLocaleLowerCase();
    const text = previous === letter ? letter : previous + letter;

    buffer.current = { text, time: now };

    const start = Math.max(0, index + (text === letter ? 1 : 0));

    for (let offset = 0; offset < items.length; offset++) {
      const item = items[(start + offset) % items.length];
      const label =
        item.dataset.textValue ??
        item.querySelector("[data-dropdown-label]")?.textContent ??
        item.textContent ??
        "";

      if (label.trim().toLocaleLowerCase().startsWith(text)) {
        return item;
      }
    }
  }

  const reset = useCallback(() => {
    buffer.current.text = "";
  }, []);

  return { search, reset };
}
