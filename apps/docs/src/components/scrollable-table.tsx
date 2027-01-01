"use client";

import { Box } from "@locus-ui/components";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import styles from "./scrollable-table.module.css";

interface ScrollableTableProps {
  caption: string;
  className?: string;
  children: ReactNode;
}

export function ScrollableTable({
  caption,
  className,
  children,
}: ScrollableTableProps) {
  const captionId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const table = tableRef.current;

    if (!container || !table) {
      return;
    }

    const observer = new ResizeObserver(() => {
      setOverflowing(container.scrollWidth > container.clientWidth);
    });

    observer.observe(container);
    observer.observe(table);

    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={containerRef}
      radius="none"
      role={overflowing ? "region" : undefined}
      aria-labelledby={overflowing ? captionId : undefined}
      tabIndex={overflowing ? 0 : undefined}
      className={`${styles.container} relative overflow-x-auto`}
    >
      <table ref={tableRef} className={className}>
        <caption id={captionId} className="sr-only">{caption}</caption>
        {children}
      </table>
    </Box>
  );
}
