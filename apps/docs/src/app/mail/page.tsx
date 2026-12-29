import { LocusMailIcon } from "@/components/icons/locus-mail";
import { TitleLinks } from "@/components/layout/title-links";
import { MailShowcase } from "@/components/mail/mail-showcase";
import { FeatureCards } from "@/components/layout/feature-cards";
import { InstallPanel } from "@/components/layout/install-panel";
import { Box, Grid, Text } from "@locus-ui/components";
import type { Metadata } from "next";
import marketing from "@/components/home/marketing.module.css";
import layoutStyles from "@/components/layout/site-layout.module.css";

export const metadata: Metadata = {
  title: "Locus Mail — React emails",
  description:
    "Build emails in React, preview them locally, and send with a typed API and swappable transport. Resend is included.",
};

export default function MailPage() {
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
            <LocusMailIcon className="hidden lg:block w-full h-auto" />
            <Box className="min-w-0">
              <Text as="h1" weight="semibold" className={marketing.heading}>
                A better workflow
                <br />
                for your next email.
              </Text>
              <Text mt="6" className={marketing.lead}>
                Write React templates, preview with real props, and send through
                a typed API. Your templates own their HTML and styling. Your
                transport handles delivery.
              </Text>
              <TitleLinks mail />
            </Box>
          </Grid>
        </Box>
        <Grid gap="8" columns={{ initial: "1", md: "2" }} align="center" className="text-left">
          <Box className="min-w-0">
            <Text as="h2" weight="semibold" className="text-3xl">
              From component to conversation.
            </Text>
            <Text mt="4" className="leading-[1.8] opacity-70">
              Give each template sample props, then explore it locally. Edit
              JSON data, switch preview widths, and inspect or export the HTML
              without setting up a separate app.
            </Text>
            <InstallPanel command="npm install @locus-ui/mail" />
            <InstallPanel title="Preview" command="npx locus-mail" />
          </Box>
          <MailShowcase />
        </Grid>
        <FeatureCards
          features={[
            {
              title: "Write it in React",
              description: "Keep email markup in a component and sample props in previewData.",
              href: "/docs/mail",
              color: "primary",
            },
            {
              title: "Preview as you build",
              description: "Discover templates, edit props, and test desktop and mobile widths locally.",
              href: "/docs/mail/preview",
              color: "secondary",
            },
            {
              title: "Send with confidence",
              description: "Map typed inputs to content and recipients. Use Resend or supply your own transport.",
              href: "/docs/mail/sending",
              color: "tertiary",
            },
          ]}
        />
      </main>
    </Box>
  );
}
