import { GitHubIcon } from "@/components/icons/github";
import { NpmIcon } from "@/components/icons/npm";
import { Box, Flex, Text } from "@locus-ui/components";
import Link from "next/link";

const links = [
  { label: "GitHub", href: "https://github.com/LocusInc" },
  { label: "npm", href: "https://www.npmjs.com/org/locus-ui" },
  { label: "Documentation", href: "/docs" },
];

export function Footer() {
  return (
    <footer className="mt-16 w-full border-t border-[rgb(var(--surface-1))] text-sm text-[rgb(var(--text))]">
      <Box pt="6" pb="8" className="site-container">
        <Link href="/" className="hover:underline">
          <Text as="span" className="font-semibold">
            Locus
          </Text>
        </Link>
        <Text mt="2" className="opacity-70">
          React tools for interfaces and inboxes. Build with Locus UI and Locus
          Mail.
        </Text>
        <Flex mt="4" wrap="wrap" align="center" justify="between" gap="4">
          <nav aria-label="Locus resources">
            <Flex wrap="wrap" align="center" className="gap-x-5 gap-y-2">
              {links.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="inline-flex items-center gap-2 opacity-70 hover:opacity-100 hover:underline focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--primary))]"
                >
                  {label === "GitHub" && <GitHubIcon />}
                  {label === "npm" && <NpmIcon />}

                  <Text as="span">{label}</Text>
                </Link>
              ))}
            </Flex>
          </nav>
        </Flex>
      </Box>
    </footer>
  );
}
