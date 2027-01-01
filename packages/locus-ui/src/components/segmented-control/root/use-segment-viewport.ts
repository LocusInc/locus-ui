"use client";

import { ReactNode, useLayoutEffect, useRef } from "react";

function revealChoice(viewport: HTMLElement) {
  if (viewport.scrollWidth <= viewport.clientWidth) {
    return;
  }

  const radio = viewport.querySelector("input:focus") ?? viewport.querySelector("input:checked");

  if (!radio) {
    return;
  }

  const bounds = viewport.getBoundingClientRect();
  const item = radio.getBoundingClientRect();

  if (item.left < bounds.left) {
    viewport.scrollLeft += item.left - bounds.left;
  } else if (item.right > bounds.right) {
    viewport.scrollLeft += item.right - bounds.right;
  }
}

// Inline-size containment would collapse a fit-content root. Measure the
// available space independently of the track, which may be wider when scrolling.
function updateLayout(viewport: HTMLElement, track: HTMLElement) {
  const style = getComputedStyle(track);
  const width = viewport.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const equal = style.getPropertyValue("--segment-display").trim() === "grid";
  const wrap = style.flexWrap === "wrap";
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const gap = parseFloat(style.columnGap);
  // Leave room for a short label and its padding, including at larger sizes.
  const minimum = Math.max(5.75 * rem, 5 * parseFloat(style.fontSize));
  const columns = width <= 14 * rem ? 1 : Math.max(1, Math.floor((width + gap) / (minimum + gap)));

  const multipleRows = wrap && equal && columns < track.childElementCount;

  viewport.toggleAttribute("data-columns", multipleRows);

  if (multipleRows) {
    track.style.setProperty("--segment-columns", String(columns));
  } else {
    track.style.removeProperty("--segment-columns");
  }

  viewport.toggleAttribute("data-compact", wrap && equal && width > 14 * rem && width <= 22 * rem);

  if (wrap) {
    track.style.removeProperty("--segment-available");
  } else {
    track.style.setProperty("--segment-available", Math.max(0, width) + "px");
  }

  revealChoice(viewport);
}

export function useSegmentViewport(variant: string | undefined, children: ReactNode, value?: string) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const viewport = ref.current;
    const track = viewport?.firstElementChild;

    if (!viewport || !(track instanceof HTMLElement)) {
      return;
    }

    const update = () => updateLayout(viewport, track);
    const reveal = () => revealChoice(viewport);

    update();
    const observer = new ResizeObserver(update);

    observer.observe(viewport);
    observer.observe(track);
    viewport.addEventListener("focusin", reveal);
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      viewport.removeEventListener("focusin", reveal);
      window.removeEventListener("resize", update);
    };
  }, [variant, children, value]);

  return ref;
}
