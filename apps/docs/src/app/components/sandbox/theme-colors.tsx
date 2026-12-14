import { ColorScaleTable } from "@/components/color-scale-table";
import { Box, Text } from "@locus-ui/components";
import Link from "next/link";

export function ThemeColors() {
  return (
    <section
      id="color-theme"
      aria-labelledby="color-theme-title"
      className="scroll-mt-20"
    >
      <Text as="h2" id="color-theme-title" className="text-xl font-semibold">
        <Link
          href="/docs/components/theme#gray-and-primary-scales"
          className="hover:underline focus-visible:underline"
        >
          Color theme
        </Link>
      </Text>
      <Text mt="2" className="leading-[1.8] opacity-70">
        Use Theme Control to adjust the gray, primary color, or mix percentage.
      </Text>

      <Box mt="4">
        <ColorScaleTable />
      </Box>
    </section>
  );
}
