import Link from "next/link";
import { Box, Flex, Text } from "@locus-ui/components";
import { version } from "../../../../packages/locus-ui/package.json";

const links = [
  { label: "GitHub", href: "https://github.com/LocusInc/locus-ui" },
  { label: "npm", href: "https://www.npmjs.com/package/@locus-ui/components" },
  { label: "Report an issue", href: "https://github.com/LocusInc/locus-ui/issues" },
  { label: "Getting Started", href: "/docs/overview/getting-started" },
];

export function DocsFooter() {
  return (
    <footer className="mt-16 w-full border-t border-[rgb(var(--surface-1))] text-sm text-[rgb(var(--text))]">
      <Box pt="6" pb="8" className="px-4 sm:px-20">
        <Link href="/docs/overview/about" className="hover:underline">
          <Text as="span" className="font-semibold">Locus UI</Text>
        </Link>
        <Text mt="2" className="opacity-70">
          An optionally unstyled React component library. Build with themes or make it your own.
        </Text>
        <Flex mt="4" wrap="wrap" align="center" justify="between" gap="4">
          <nav aria-label="Locus UI resources">
            <Flex wrap="wrap" align="center" className="gap-x-5 gap-y-2">
              {links.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="inline-flex items-center gap-2 opacity-70 hover:opacity-100 hover:underline focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--primary))]"
                >
                  {label === "GitHub" && (
                    <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                      <path d="M12 .297C5.37.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.237 1.838 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.467-1.334-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.123-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.52 11.52 0 0 1 12 6.099c1.02.005 2.047.138 3.005.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.625-5.479 5.922.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.29 0 .322.216.694.825.576C20.565 22.092 24 17.596 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  )}
                  {label === "npm" && (
                    <svg aria-hidden="true" focusable="false" width="24" height="16" viewBox="0 7 24 10" fill="currentColor" className="shrink-0">
                      <path d="M0 7.334v8h6.667v1.333H12v-1.333h12v-8zm6.667 6.666H5.333v-4H4v4H1.333V8.667h5.334zm4 1.334H9.333V8.667h5.334V14H12v1.334zm12-1.334h-1.334v-4H20v4h-1.333v-4h-1.334v4H16V8.667h6.667zM10.667 10H12v2.667h-1.333z" />
                    </svg>
                  )}
                  <Text as="span">{label}</Text>
                </Link>
              ))}
            </Flex>
          </nav>
          <Text as="span" aria-label={`Locus UI version ${version}`} className="ml-auto whitespace-nowrap opacity-70">
            v{version}
          </Text>
        </Flex>
      </Box>
    </footer>
  );
}
