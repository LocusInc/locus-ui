"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "../layout/documentation.module.css";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const TableOfContents = () => {
  const pathname = usePathname();

  const [headings, setHeadings] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const linksRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{
    top: number;
    height: number;
  } | null>(null);

  useLayoutEffect(() => {
    const links = linksRef.current;

    if (!links) {
      return;
    }

    const updateIndicator = () => {
      const activeLink = links.querySelector<HTMLAnchorElement>(
        '[aria-current="location"]',
      );

      if (!activeLink) {
        return;
      }

      const next = {
        top: activeLink.offsetTop,
        height: activeLink.offsetHeight,
      };

      setIndicator((previous) =>
        previous?.top === next.top && previous.height === next.height
          ? previous
          : next,
      );
    };

    updateIndicator();
    const observer = new ResizeObserver(updateIndicator);

    observer.observe(links);
    links.querySelectorAll("a").forEach((link) => observer.observe(link));

    return () => observer.disconnect();
  }, [activeId, headings]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const content = document.querySelector("[data-docs-content]");
      const elements =
        content?.querySelectorAll(":is(h1, h2, h3):not(.docs-preview *)") ?? [];
      const items: TocItem[] = Array.from(elements).map((el) => {
        if (!el.id) {
          el.id = slugify(el.textContent ?? "");
        }

        return {
          id: el.id,
          text: el.textContent ?? "",
          level: Number(el.tagName[1]),
        };
      });

      setHeadings(items);
      setActiveId("");
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    if (headings.length === 0) {
      return;
    }

    const root = document.documentElement;
    const updateActiveHeading = () => {
      // Allow for fractional pixels when native fragment scrolling settles.
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) + 1;
      const atEnd = window.scrollY + root.clientHeight >= root.scrollHeight - 1;
      let currentId = headings[0].id;

      for (const { id } of headings) {
        const el = document.getElementById(id);

        if (!el) {
          continue;
        }

        const top = el.getBoundingClientRect().top;

        if (top <= offset) {
          currentId = id;
        } else if (!atEnd || top >= root.clientHeight) {
          break;
        } else if (window.location.hash === `#${id}`) {
          // Short final sections cannot scroll all the way to the header.
          currentId = id;
          break;
        }
      }

      setActiveId(currentId);
    };

    const handleHashChange = () => {
      const id = window.location.hash.slice(1);

      if (headings.some((heading) => heading.id === id)) {
        document.getElementById(id)?.focus({ preventScroll: true });
      }

      updateActiveHeading();
    };

    window.addEventListener("scroll", updateActiveHeading, { passive: true });
    window.addEventListener("resize", updateActiveHeading);
    window.addEventListener("hashchange", handleHashChange);
    updateActiveHeading();

    return () => {
      window.removeEventListener("scroll", updateActiveHeading);
      window.removeEventListener("resize", updateActiveHeading);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav aria-label="On this page" className="w-full min-w-0">
      <div ref={linksRef} className="relative flex min-w-0 flex-col gap-1">
        {indicator && (
          <span
            aria-hidden="true"
            className={`${styles.indicator} pointer-events-none absolute top-0 left-0 w-px transition-[transform,height] duration-200 ease-out motion-reduce:transition-none`}
            style={{
              transform: `translateY(${indicator.top}px)`,
              height: indicator.height,
            }}
          />
        )}
        {headings.map((heading) => {
          const isActive = heading.id === (activeId || headings[0]?.id);

          return (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`${styles.navLink} ${heading.level === 1 ? "min-h-10 flex items-center" : "block py-0.5"} min-w-0 border-l border-transparent whitespace-normal wrap-anywhere`}
              style={{ paddingLeft: `${8 + (heading.level - 1) * 12}px` }}
            >
              {heading.text}
            </a>
          );
        })}
      </div>
    </nav>
  );
};
