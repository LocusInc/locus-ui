import { SignInPreview } from "@/components/components/sign-in-preview";
import Locus from "@/components/icons/locus";
import { TitleLinks } from "@/components/layout/title-links";
import { FeatureCards } from "@/components/layout/feature-cards";
import { InstallPanel } from "@/components/layout/install-panel";
import { Box, Grid, Text } from "@locus-ui/components";
import type { Metadata } from "next";
import marketing from "@/components/home/marketing.module.css";
import layoutStyles from "@/components/layout/site-layout.module.css";

export const metadata: Metadata = {
  title: "Locus UI — React components",
  description:
    "Explore optionally unstyled React components, composable layouts, and themes from Locus UI.",
};

const installCommand = "npm install @locus-ui/components";

export default function ComponentsPage() {
  return (
    <Box className={marketing.background}>
      <main
        id="main-content"
        tabIndex={-1}
        className={`${layoutStyles.container} pb-20`}
      >
        <Box className={marketing.hero}>
          <Grid
            gap="8"
            align="start"
            className="grid-cols-1 lg:grid-cols-[192px_minmax(0,1fr)] xl:grid-cols-[224px_minmax(0,1fr)]"
          >
            <Box
              className="hidden lg:block aspect-square p-[10%]"
              aria-hidden="true"
            >
              <Locus size={224} className="w-full h-auto" />
            </Box>
            <Box className="min-w-0">
              <Text as="h1" weight="semibold" className={marketing.heading}>
                Your interface.
                <br />
                Your design.
              </Text>
              <Text className={marketing.lead} mt="6">
                An optionally unstyled React component library. Compose the
                essentials, start with a theme, and shape every detail to fit
                your product.
              </Text>
              <TitleLinks />
            </Box>
          </Grid>
        </Box>
        <Grid
          gap="8"
          columns={{ initial: "1", md: "2" }}
          align="center"
          className="text-left"
        >
          <Box className="min-w-0">
            <Text as="h2" weight="semibold" className="text-3xl">
              Small pieces. Real interfaces.
            </Text>
            <Text mt="4" className="leading-[1.8] opacity-70">
              Layout, typography, inputs, and controls share a consistent set of
              props. These are real Locus UI components, try them out.
            </Text>
            <InstallPanel command={installCommand} />
          </Box>
          <SignInPreview />
        </Grid>
        <FeatureCards
          features={[
            {
              title: "Compose your layouts",
              description: "Build responsive structures with Box, Container, Flex, and Grid.",
              href: "/docs/layout/flex",
              color: "primary",
            },
            {
              title: "Choose your styling",
              description: "Use themed variants or customize the components to fit your design.",
              href: "/docs/components/theme",
              color: "secondary",
            },
            {
              title: "Sweat the details",
              description: "Add dropdowns, tooltips, accordions, and the controls your interface needs.",
              href: "/docs/components/button",
              color: "tertiary",
            },
          ]}
        />
      </main>
    </Box>
  );
}
