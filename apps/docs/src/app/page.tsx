import { LogoAnimation } from "@/components/home/logo-animation";
import { GitHubIcon } from "@/components/icons/github";
import { NpmIcon } from "@/components/icons/npm";
import { Box, Flex, Grid, Text } from "@locus-ui/components";
import Link from "next/link";

export default function Home() {
  return (
    <Box className="marketing-background">
      <main className="site-container site-marketing">
        <Grid
          gap="8"
          className="site-hero grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px] items-center"
        >
          <Flex direction="column" gap="6" className="min-w-0">
            <Text as="h1" className="site-heading">
              Tools for what
              <br />
              you build next.
            </Text>
            <Text className="site-lead">
              React tools for the details that make a product feel complete.
              Build your interface with Locus UI, and your emails with Locus
              Mail.
            </Text>
            <Link href="/docs" className="site-text-link">
              Explore the documentation <span aria-hidden="true">→</span>
            </Link>
          </Flex>
          <LogoAnimation />
        </Grid>

        <Grid className="grid-cols-1 md:grid-cols-2" gap="6">
          {[
            {
              name: "Locus UI",
              href: "/components",
              pkg: "@locus-ui/components",
              repository: "https://github.com/LocusInc/locus-ui",
              description:
                "Composable React components. Start with a theme, or take full control of the styling.",
              detail: "Layouts · Controls · Themes",
            },
            {
              name: "Locus Mail",
              href: "/mail",
              pkg: "@locus-ui/mail",
              repository: "https://github.com/LocusInc/locus-mail",
              description:
                "Write emails in React, preview them locally, and send through a typed API.",
              detail: "Templates · Local preview · Sending",
            },
          ].map((product) => (
            <Box key={product.href} className="site-product-card relative">
              <Flex direction="column" gap="4">
                <Link
                  href={product.href}
                  className="after:absolute after:inset-0"
                >
                  <Flex justify="between" align="center" gap="4">
                    <Text as="h2" className="text-3xl font-semibold">
                      {product.name}
                    </Text>
                    <Text aria-hidden="true">↗</Text>
                  </Flex>
                </Link>

                <Text className="site-muted">{product.description}</Text>

                <Flex
                  mt="4"
                  justify="between"
                  align="center"
                  gap="4"
                  wrap="wrap"
                >
                  <Flex
                    direction="column"
                    gap="2"
                    className="min-w-0"
                    align="start"
                  >
                    <Text className="text-sm font-mono wrap-break-word">
                      {product.pkg}
                    </Text>
                    <Text className="site-muted text-sm">{product.detail}</Text>
                  </Flex>

                  <Flex gap="2" align="center" className="shrink-0">
                    {(
                      [
                        { name: "GitHub", href: product.repository },
                        {
                          name: "npm",
                          href: `https://www.npmjs.com/package/${product.pkg}`,
                        },
                      ] as const
                    ).map(({ name, href }) => (
                      <Link
                        key={name}
                        href={href}
                        aria-label={`${product.name} on ${name}`}
                        title={`${product.name} on ${name}`}
                        className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-md opacity-70 hover:opacity-100 hover:bg-[rgba(var(--primary),0.1)]"
                      >
                        {name === "GitHub" ? (
                          <GitHubIcon size={24} />
                        ) : (
                          <NpmIcon size={24} />
                        )}
                      </Link>
                    ))}
                  </Flex>
                </Flex>
              </Flex>
            </Box>
          ))}
        </Grid>
      </main>
    </Box>
  );
}
