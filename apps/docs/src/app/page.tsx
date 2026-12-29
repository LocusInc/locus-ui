import { LogoAnimation } from "@/components/home/logo-animation";
import { GitHubIcon } from "@/components/icons/github";
import { NpmIcon } from "@/components/icons/npm";
import { Box, Flex, Grid, Panel, Text } from "@locus-ui/components";
import Link from "next/link";
import marketing from "@/components/home/marketing.module.css";
import layoutStyles from "@/components/layout/site-layout.module.css";
import actionStyles from "@/components/layout/title-links.module.css";

export default function Home() {
  return (
    <Box className={marketing.background}>
      <main
        id="main-content"
        tabIndex={-1}
        className={`${layoutStyles.container} pb-20`}
      >
        <Grid
          gap="8"
          align="center"
          className={`${marketing.hero} grid-cols-1 text-left lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px]`}
        >
          <Flex direction="column" gap="6" className="min-w-0">
            <Text as="h1" weight="semibold" className={marketing.heading}>
              Tools for what
              <br />
              you build next.
            </Text>
            <Text className={marketing.lead}>
              React tools for the details that make a product feel complete.
              Build your interface with Locus UI, and your emails with Locus
              Mail.
            </Text>
            <Link
              href="/docs"
              className={`${actionStyles.action} button self-start`}
              data-variant="solid"
              data-color="primary"
              data-size="lg"
            >
              Explore the documentation
            </Link>
          </Flex>
          <LogoAnimation />
        </Grid>

        <Grid columns={{ initial: "1", sm: "2" }} gap="6">
          {[
            {
              name: "Locus UI",
              color: "primary",
              href: "/components",
              pkg: "@locus-ui/components",
              repository: "https://github.com/LocusInc/locus-ui",
              description:
                "Composable React components. Start with a theme, or take full control of the styling.",
              detail: "Layouts · Controls · Themes",
            },
            {
              name: "Locus Mail",
              color: "secondary",
              href: "/mail",
              pkg: "@locus-ui/mail",
              repository: "https://github.com/LocusInc/locus-mail",
              description:
                "Write emails in React, preview them locally, and send through a typed API.",
              detail: "Templates · Local preview · Sending",
            },
          ].map((product) => (
            <Panel
              key={product.href}
              variant="outlined"
              color={product.color}
              opacity={30}
              p={{ initial: "6", lg: "8" }}
              radius="lg"
              className={`${marketing.productPanel} relative min-w-0 motion-safe:transition-colors`}
            >
              <Flex direction="column" gap="4">
                <Link
                  href={product.href}
                  className="hover:underline focus-visible:underline after:absolute after:inset-0"
                >
                  <Text as="h2" weight="semibold" className="text-3xl">
                    {product.name}
                  </Text>
                </Link>

                <Text className="leading-[1.8] opacity-70">{product.description}</Text>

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
                    <Text className="text-sm leading-[1.8] opacity-70">{product.detail}</Text>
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
                        className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-md opacity-70 hover:opacity-100 hover:bg-(--color-4)"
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
            </Panel>
          ))}
        </Grid>
      </main>
    </Box>
  );
}
