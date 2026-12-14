"use client";

import { Button, Flex, Text, useTheme } from "@locus-ui/components";

export default function ThemeToggle() {
  const { appearance, onAppearanceChange } = useTheme();
  const next = appearance === "light" ? "dark" : "light";

  return (
    <Flex direction="column" align="center" gap="3">
      <Text>Current appearance: {appearance}</Text>
      <Button variant="muted" onClick={() => onAppearanceChange?.(next)}>
        Switch to {next} mode
      </Button>
    </Flex>
  );
}
