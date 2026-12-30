/** Reveal an item without scrolling the page or any outer containers. */
export function scrollItemIntoView(viewport: HTMLElement, item: HTMLElement) {
  if (viewport.scrollHeight <= viewport.clientHeight) {
    return;
  }

  const top = viewport.getBoundingClientRect().top + viewport.clientTop;
  const bottom = top + viewport.clientHeight;
  const rect = item.getBoundingClientRect();

  if (rect.top < top) {
    viewport.scrollTop += rect.top - top;
  } else if (rect.bottom > bottom) {
    viewport.scrollTop += rect.bottom - bottom;
  }
}
