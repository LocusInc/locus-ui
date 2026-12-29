"use client";

import Locus from "@/components/icons/locus";
import { Flex, Text } from "@locus-ui/components";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./site-layout.module.css";

const navLinkClass =
  "py-1 text-[0.875rem] opacity-70 hover:opacity-100 aria-[current=page]:opacity-100 aria-[current=page]:underline underline-offset-8";

export function Header() {
  const pathname = usePathname();
  const inDocs = pathname === "/docs" || pathname.startsWith("/docs/");
  const isSandbox = pathname === "/components/sandbox";
  const inComponents = pathname === "/components" || pathname.startsWith("/components/");

  return (
    <header className="sticky top-0 z-40 border-b border-(--gray-3) bg-(--gray-1) text-(--gray-12)">
      {inDocs && (
        <a href="#docs-content" className={styles.skipLink}>
          Skip to content
        </a>
      )}
      <Flex
        align="baseline"
        gap={{ initial: "2", sm: "8" }}
        wrap="wrap"
        py="3"
        className={styles.container}
      >
        <Link
          href="/"
          aria-label="Locus home"
          className="inline-block shrink-0 whitespace-nowrap"
        >
          <Text as="span" className="font-semibold tracking-tight">
            <Locus size={28} className="me-2 inline-block align-middle" />
            Locus Inc
          </Text>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-4 gap-y-1 max-sm:basis-full"
        >
          <Flex align="baseline" gap="4">
            {[
              ["Components", "/components"],
              ["Mail", "/mail"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={
                  pathname === href || (!isSandbox && pathname.startsWith(`${href}/`))
                    ? "page"
                    : undefined
                }
                className={navLinkClass}
              >
                <Text as="span">{label}</Text>
              </Link>
            ))}
          </Flex>
          <Flex align="baseline" gap="4" className="ms-auto">
            {inComponents && (
              <Link
                href="/components/sandbox"
                className={navLinkClass}
                aria-current={isSandbox ? "page" : undefined}
              >
                <Text as="span">Sandbox</Text>
              </Link>
            )}
            <Link
              href="/docs"
              aria-current={inDocs ? "page" : undefined}
              className={navLinkClass}
            >
              <Text as="span">Documentation</Text>
            </Link>
          </Flex>
        </nav>
      </Flex>
    </header>
  );
}
