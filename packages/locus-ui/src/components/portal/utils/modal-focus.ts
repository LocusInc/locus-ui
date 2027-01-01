function tabStops(content: HTMLElement) {
  const candidates = content.querySelectorAll<HTMLElement>(
    "a[href], button, input, select, textarea, summary, iframe, [tabindex], [contenteditable]",
  );

  const visible = Array.from(candidates).filter((node) => {
    if (
      node.tabIndex < 0 &&
      !(node.isContentEditable && !node.hasAttribute("tabindex"))
    ) {
      return false;
    }

    return (
      !node.matches(":disabled") &&
      !node.closest("[inert]") &&
      node.getClientRects().length > 0 &&
      getComputedStyle(node).visibility === "visible"
    );
  });

  // Only the checked radio (or the first in an unchecked group) is a tab stop.
  return visible
    .filter((node) => {
      if (
        !(node instanceof HTMLInputElement) ||
        node.type !== "radio" ||
        !node.name
      ) {
        return true;
      }

      const group = visible.filter(
        (other): other is HTMLInputElement =>
          other instanceof HTMLInputElement &&
          other.type === "radio" &&
          other.name === node.name &&
          other.form === node.form,
      );

      return node === (group.find((radio) => radio.checked) ?? group[0]);
    })
    .sort(
      (a, b) =>
        (a.tabIndex > 0 ? a.tabIndex : Infinity) -
        (b.tabIndex > 0 ? b.tabIndex : Infinity),
    );
}

export function focusDialog(
  content: HTMLElement,
  initial?: HTMLElement | null,
) {
  if (initial && content.contains(initial)) {
    initial.focus();
  }

  if (!content.contains(document.activeElement)) {
    (tabStops(content)[0] ?? content).focus();
  }
}

export function trapTab(event: KeyboardEvent, layers: HTMLElement[]) {
  const stops = layers.flatMap(tabStops);
  const first = stops[0];
  const last = stops[stops.length - 1];
  const active = document.activeElement;
  const atEdge = active === (event.shiftKey ? first : last);

  if (!first || atEdge || active === layers[0] || active === document.body) {
    event.preventDefault();
    const target = event.shiftKey ? last : first;

    (target ?? layers[0]).focus();
  }
}
