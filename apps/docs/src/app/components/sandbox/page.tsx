import { Box, Text } from "@locus-ui/components";
import type { Metadata } from "next";
import { Sandbox } from "./sandbox";
import { ThemeColors } from "./theme-colors";
import styles from "@/components/layout/site-layout.module.css";

export const metadata: Metadata = {
  title: "Locus UI | Sandbox",
  description:
    "Compare Locus UI components and their variants in light and dark.",
};

export default function SandboxPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={`${styles.container} py-10 text-(--gray-12)`}
    >
      <Text as="h1" className="text-4xl font-semibold">
        Sandbox
      </Text>
      <Text mt="2" className="leading-[1.8] opacity-70">
        Press Alt+T or tap Theme to open the theme control. Use it to see how
        components change under different theme conditions. Open menus and try
        the controls to see their interactive states.
      </Text>

      <Box mt="8">
        <ThemeColors />
      </Box>

      <Box mt="48px">
        <Sandbox />
      </Box>
    </main>
  );
}
