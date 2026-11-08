import { ComponentShowcase } from "@/components/components/component-showcase";
import Locus from "@/components/icons/locus";
import { TitleLinks } from "@/components/layout/title-links";
import { CodeBox } from "@/components/markdown/code-box";
import { Box, Grid, Text } from "@locus-ui/components";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Locus UI — React components",
  description:
    "Explore optionally unstyled React components, composable layouts, and themes from Locus UI.",
};

export default function ComponentsPage() {
  return (
    <Box className="marketing-background">
      <main className="site-container site-marketing">
        <Box className="site-hero">
          <Grid
            gap="8"
            className="grid-cols-1 lg:grid-cols-[192px_minmax(0,1fr)] xl:grid-cols-[224px_minmax(0,1fr)] items-start"
          >
            <Box className="hidden lg:block aspect-square p-[10%]">
              <Locus size={224} className="w-full h-auto" />
            </Box>
            <Box className="min-w-0">
              <Text as="h1" className="site-heading">
                Your interface.
                <br />
                Your design.
              </Text>
              <Text className="site-lead" mt="6">
                An optionally unstyled React component library. Compose the
                essentials, start with a theme, and shape every detail to fit
                your product.
              </Text>
              <TitleLinks />
            </Box>
          </Grid>
        </Box>
        <Grid gap="8" className="grid-cols-1 lg:grid-cols-2 items-center">
          <Box>
            <Text as="h2" className="text-3xl font-semibold">
              Small pieces. Real interfaces.
            </Text>
            <Text mt="4" className="site-muted">
              Layout, typography, inputs, and controls share a consistent set of
              props. These are real Locus UI components, try them out.
            </Text>
            <Box mt="6">
              <CodeBox title="Install" language="bash">
                npm install @locus-ui/components
              </CodeBox>
            </Box>
          </Box>
          <ComponentShowcase />
        </Grid>
        <Grid gap="6" className="grid-cols-1 md:grid-cols-3 mt-16">
          {[
            [
              "Compose your layouts",
              "Build responsive structures with Box, Flex, and Grid.",
              "/docs/layout/flex",
            ],
            [
              "Choose your styling",
              "Use themed variants or customize the components to fit your design.",
              "/docs/components/theme",
            ],
            [
              "Sweat the details",
              "Add dropdowns, tooltips, accordions, and the controls your interface needs.",
              "/docs/components/button",
            ],
          ].map(([title, description, href]) => (
            <Link key={href} href={href} className="site-product-card">
              <Text as="h2" className="text-lg font-semibold">
                {title} <span aria-hidden="true">↗</span>
              </Text>
              <Text mt="4" className="site-muted">
                {description}
              </Text>
            </Link>
          ))}
        </Grid>
      </main>
    </Box>
  );
}
