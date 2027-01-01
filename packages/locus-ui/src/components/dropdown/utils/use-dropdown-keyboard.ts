import { KeyboardEvent, KeyboardEventHandler, useEffect } from "react";
import { useDropdownContext } from "../dropdown-context";
import { focusMenuItem, getFocusTargets, submenuKey } from "./dropdown-focus";
import { useDropdownTypeahead } from "./use-dropdown-typeahead";

export function useDropdownKeyboard(
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>,
) {
  const context = useDropdownContext();
  const { mode, parentDropdown, triggerRef } = context;
  const { search, reset } = useDropdownTypeahead();

  useEffect(() => {
    if (!context.open) {
      reset();
    }
  }, [context.open, reset]);

  return function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    // React events from a portaled submenu bubble through the parent menu.
    if (!event.currentTarget.contains(event.target as Node)) {
      return;
    }

    onKeyDown?.(event);

    if (event.defaultPrevented || event.nativeEvent.isComposing) {
      return;
    }

    const { key } = event;
    const back =
      submenuKey(triggerRef.current) === "ArrowRight"
        ? "ArrowLeft"
        : "ArrowRight";

    if (
      key === "Escape" ||
      (mode === "menu" && parentDropdown && key === back)
    ) {
      event.preventDefault();
      event.stopPropagation();
      context.close();
      triggerRef.current?.focus({ preventScroll: true });

      return;
    }

    if (mode === "custom" && key !== "Tab") {
      return;
    }

    const items = getFocusTargets(event.currentTarget, mode);
    const index = items.indexOf(event.target as HTMLElement);
    let target: HTMLElement | undefined;

    switch (key) {
      case "Tab":
        target = items[index + (event.shiftKey ? -1 : 1)];

        if (!target) {
          // Let native Tab continue from the trigger, outside the portal.
          context.closeTree();

          return;
        }

        if (mode === "custom") {
          return;
        }

        break;
      case "Home":
        target = items[0];
        break;
      case "End":
        target = items[items.length - 1];
        break;
      case "ArrowDown":
        target = items[index + 1] ?? items[0];
        break;
      case "ArrowUp":
        target = items[index - 1] ?? items[items.length - 1];
        break;
      default:
        if (
          key.length !== 1 ||
          key === " " ||
          event.ctrlKey ||
          event.altKey ||
          event.metaKey
        ) {
          return;
        }

        event.preventDefault();
        const match = search(key, items, index);

        if (match) {
          focusMenuItem(event.currentTarget, match);
        }

        return;
    }

    reset();
    event.preventDefault();

    if (target) {
      focusMenuItem(event.currentTarget, target);
    }
  };
}
