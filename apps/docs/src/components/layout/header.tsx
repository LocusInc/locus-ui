"use client";

import Locus from "@/components/icons/locus";
import { Flex, Text } from "@locus-ui/components";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <Flex
        align="center"
        justify="between"
        gap="4"
        wrap="wrap"
        py="3"
        className="site-container"
      >
        <Link
          href="/"
          aria-label="Locus home"
          className="inline-flex items-center gap-2"
        >
          <Locus size={28} />
          <Text as="span" className="font-semibold tracking-tight">
            Locus Inc
          </Text>
        </Link>

        <nav aria-label="Main navigation">
          <Flex align="center" gap="4" wrap="wrap">
            {[
              ["Components", "/components"],
              ["Mail", "/mail"],
              ["Documentation", "/docs"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={
                  pathname === href || pathname.startsWith(`${href}/`)
                    ? "page"
                    : undefined
                }
                className="site-nav-link"
              >
                {label}
              </Link>
            ))}
          </Flex>
        </nav>
      </Flex>
    </header>
  );
}
