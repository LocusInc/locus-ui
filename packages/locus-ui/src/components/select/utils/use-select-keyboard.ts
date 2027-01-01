import { KeyboardEvent, useState } from "react";
import type { SelectOption } from "./select-options";
import { useSelectTypeahead } from "./use-select-typeahead";

export function useSelectKeyboard(
  options: Map<string, SelectOption>,
  value: string,
  commit: (value: string) => void,
) {
  const [highlight, setHighlight] = useState<string | null>(null);
  const typeahead = useSelectTypeahead();
  const enabled = Array.from(options.values()).filter((option) => !option.disabled);
  const open = highlight !== null;
  const active = open
    ? enabled.find((option) => option.value === highlight) ?? enabled[0]
    : undefined;

  function close() {
    typeahead.reset();
    setHighlight(null);
  }

  function show(backward = false) {
    const selected = enabled.find((option) => option.value === value);
    const fallback = backward ? enabled[enabled.length - 1] : enabled[0];

    setHighlight(selected?.value ?? fallback?.value ?? "");
  }

  function choose(next: string) {
    const option = options.get(next);

    if (option && !option.disabled) {
      close();

      if (next !== value) {
        commit(next);
      }
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.nativeEvent.isComposing) {
      return;
    }

    const { key } = event;
    const index = enabled.findIndex((option) => option.value === (active?.value ?? value));

    if (key.length === 1 && key !== " ") {
      event.preventDefault();
      const match = typeahead.search(key, enabled, index);

      if (match) {
        setHighlight(match.value);
      }

      return;
    }

    typeahead.reset();

    switch (key) {
      case "Tab": {
        if (!open) {
          return;
        }

        // Let the browser move focus beyond either boundary without selecting.
        const next = enabled[index + (event.shiftKey ? -1 : 1)];

        if (!next) {
          close();

          return;
        }

        event.preventDefault();
        setHighlight(next.value);
        break;
      }

      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();
        const backward = key === "ArrowUp";

        if (!open) {
          show(backward);
        } else if (enabled.length) {
          const next = (index + (backward ? -1 : 1) + enabled.length) % enabled.length;

          setHighlight(enabled[next].value);
        }

        break;
      }

      case "Home":
      case "End":
        event.preventDefault();
        setHighlight(enabled[key === "Home" ? 0 : enabled.length - 1]?.value ?? "");
        break;
      case "Enter":
      case " ":
        event.preventDefault();

        if (!open) {
          show();
        } else if (active) {
          choose(active.value);
        }

        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          close();
        }

        break;
    }
  }

  return { open, active, show, close, choose, setHighlight, onKeyDown };
}
