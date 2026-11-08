import { LocusMailIcon } from "@/components/icons/locus-mail";
import { TitleLinks } from "@/components/layout/title-links";
import { MailShowcase } from "@/components/mail/mail-showcase";
import { CodeBox } from "@/components/markdown/code-box";
import { Box, Grid, Text } from "@locus-ui/components";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Locus Mail — React emails",
  description:
    "Build emails in React, preview them locally, and send with a typed API and swappable transport. Resend is included.",
};

export default function MailPage() {
  return (
    <Box className="marketing-background">
      <main className="site-container site-marketing">
        <Box className="site-hero">
          <Grid
            gap="8"
            className="grid-cols-1 lg:grid-cols-[192px_minmax(0,1fr)] xl:grid-cols-[224px_minmax(0,1fr)] items-start"
          >
            <LocusMailIcon className="hidden lg:block w-full h-auto" />
            <Box className="min-w-0">
              <Text as="h1" className="site-heading">
                A better workflow
                <br />
                for your next email.
              </Text>
              <Text mt="6" className="site-lead">
                Write React templates, preview with real props, and send through
                a typed API. Your templates own their HTML and styling. Your
                transport handles delivery.
              </Text>
              <TitleLinks mail />
            </Box>
          </Grid>
        </Box>
        <Grid gap="8" className="grid-cols-1 lg:grid-cols-2 items-center">
          <Box>
            <Text as="h2" className="text-3xl font-semibold">
              From component to conversation.
            </Text>
            <Text mt="4" className="site-muted">
              Give each template sample props, then explore it locally. Edit
              JSON data, switch preview widths, and inspect or export the HTML
              without setting up a separate app.
            </Text>
            <Box mt="6">
              <CodeBox title="Install and preview" language="bash">
                {"npm install @locus-ui/mail\nnpx locus-mail"}
              </CodeBox>
            </Box>
          </Box>
          <MailShowcase />
        </Grid>
        <Grid gap="6" className="grid-cols-1 md:grid-cols-3 mt-16">
          {[
            [
              "Write it in React",
              "Keep email markup in a component and sample props in previewData.",
              "/docs/mail",
            ],
            [
              "Preview as you build",
              "Discover templates, edit props, and test desktop and mobile widths locally.",
              "/docs/mail/preview",
            ],
            [
              "Send with confidence",
              "Map typed inputs to content and recipients. Use Resend or supply your own transport.",
              "/docs/mail/sending",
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
