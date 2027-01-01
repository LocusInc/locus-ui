"use client";

import { useLayoutEffect, useState } from "react";

let overlayRegion: HTMLDivElement | undefined;
let users = 0;

export function usePortalContainer(open: boolean, grouped: boolean) {
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!open || !grouped) {
      setContainer(open ? document.body : null);

      return;
    }

    // Share one landmark without introducing a positioning or layout box.
    if (!overlayRegion) {
      overlayRegion = document.createElement("div");
      overlayRegion.setAttribute("role", "region");
      overlayRegion.setAttribute("aria-label", "Overlays");
      overlayRegion.dataset.portalRegion = "";
      overlayRegion.style.display = "contents";
      document.body.appendChild(overlayRegion);
    }

    users++;
    setContainer(overlayRegion);

    return () => {
      users--;

      if (users === 0) {
        overlayRegion?.remove();
        overlayRegion = undefined;
      }
    };
  }, [open, grouped]);

  return open ? container : null;
}
