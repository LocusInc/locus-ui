import type { DropdownContentMode } from "../dropdown-context";

export function getFocusTargets(
  content: HTMLElement,
  mode: DropdownContentMode,
) {
  const selector =
    mode === "menu"
      ? '[role="menuitem"]:not([aria-disabled="true"])'
      : 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]';

  return Array.from(content.querySelectorAll<HTMLElement>(selector)).filter(
    (node) =>
      (mode === "menu"
        ? node.closest('[role="menu"]') === content
        : node.tabIndex >= 0) &&
      !node.matches(":disabled") &&
      !node.closest("[inert]") &&
      node.getClientRects().length > 0 &&
      getComputedStyle(node).visibility === "visible",
  );
}

export function focusContent(
  content: HTMLElement,
  mode: DropdownContentMode,
  edge: "first" | "last",
) {
  const targets = getFocusTargets(content, mode);
  const target = edge === "last" ? targets[targets.length - 1] : targets[0];
  (target ?? content).focus({ preventScroll: true });
  target?.scrollIntoView({ block: "nearest" });
}

export function submenuKey(trigger: HTMLElement | null) {
  return trigger && getComputedStyle(trigger).direction === "rtl"
    ? "ArrowLeft"
    : "ArrowRight";
}
