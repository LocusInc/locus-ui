"use client";

import { ForwardedRef, useImperativeHandle, useLayoutEffect, useRef } from "react";

export function useTabVisibility(
  ref: ForwardedRef<HTMLDivElement>,
  children: React.ReactNode,
  selected?: string,
) {
  const listRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => listRef.current!, []);

  useLayoutEffect(() => {
    const list = listRef.current;

    if (!list) {
      return;
    }

    // Scroll just the list. A tab change should never move the page.
    const reveal = () => {
      const target = list.querySelector<HTMLElement>('[role="tab"]:focus') ??
        list.querySelector<HTMLElement>('[aria-selected="true"]');

      if (!target) {
        return;
      }

      const bounds = list.getBoundingClientRect();
      const tab = target.getBoundingClientRect();
      const left = bounds.left + list.clientLeft;
      const right = left + list.clientWidth;

      if (tab.left < left) {
        list.scrollLeft += tab.left - left;
      } else if (tab.right > right) {
        list.scrollLeft += tab.right - right;
      }
    };

    reveal();
    const observer = new ResizeObserver(reveal);

    observer.observe(list);

    for (const tab of Array.from(list.children)) {
      observer.observe(tab);
    }

    list.addEventListener("focusin", reveal);

    return () => {
      observer.disconnect();
      list.removeEventListener("focusin", reveal);
    };
  }, [children, selected]);

  return listRef;
}
