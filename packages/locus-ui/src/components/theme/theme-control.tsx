"use client";

import { useEffect, useState } from "react";
import { shadows } from "../../props/shadow.prop";
import { parseColor } from "../../utils/parse-color";
import { Box } from "../box";
import { Button } from "../button";
import { Flex } from "../flex";
import { Input } from "../input";
import { Panel } from "../panel";
import { Portal } from "../portal";
import { Separator } from "../separator";
import { Text } from "../text";
import { themeColorPresets } from "./theme-colors";
import { useTheme } from "./theme-context";

const ThemeControlPosition = [
  "tl",
  "top",
  "tr",
  "left",
  "center",
  "right",
  "bl",
  "bottom",
  "br",
] as const;

interface ThemeControlProps {
  position?: (typeof ThemeControlPosition)[number];
}

export function ThemeControl({ position = "bottom" }: ThemeControlProps) {
  const {
    appearance,
    onAppearanceChange,
    radius,
    onRadiusChange,
    roundness,
    onRoundnessChange,
    spacing,
    onSpacingChange,
    primary,
    onPrimaryChange,
    gray,
    onGrayChange,
    mix,
    onMixChange,
    transparency,
    onTransparencyChange,
    blur,
    onBlurChange,
    shadow,
    onShadowChange,
  } = useTheme();

  const [visible, setVisible] = useState(false);
  const primaryRgb = parseColor(primary).replace(/\s/g, "");

  const radii = ["none", "xs", "sm", "md", "lg", "xl", "full"] as const;

  const spacings = ["xs", "sm", "md", "lg", "xl"] as const;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.altKey && event.code === "KeyT") {
        event.preventDefault();
        setVisible(!visible);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [visible]);

  return (
    <>
      <Panel
        variant="muted"
        style={{
          position: "fixed",
          bottom: 16,
          right: 16,
          zIndex: 9999,
        }}
      >
        <Button
          size="sm"
          variant="outlined"
          className="sm:hidden flex"
          aria-label="Toggle theme control"
          onClick={() => setVisible((v) => !v)}
        >
          Theme
        </Button>
      </Panel>

      <Portal.Root open={visible} onOpenChange={setVisible}>
        <Portal.Content position={position}>
          <Panel
            variant="outlined"
            blur={0}
            m="4"
            p="4"
            style={{
              backgroundColor: "var(--gray-1)",
              maxWidth: "calc(100dvw - 2rem)",
              maxHeight: "calc(100dvh - 2rem)",
              overflowY: "auto",
            }}
          >
            <Flex direction="column" gap="2">
              <Flex justify="between" align="center">
                <Text className="text-lg font-bold">Theme Control</Text>

                <Flex gap="2">
                  <Button
                    size="sm"
                    variant={appearance === "light" ? "solid" : "outlined"}
                    onClick={() => onAppearanceChange?.("light")}
                  >
                    Light
                  </Button>

                  <Button
                    size="sm"
                    variant={appearance === "dark" ? "solid" : "outlined"}
                    onClick={() => onAppearanceChange?.("dark")}
                  >
                    Dark
                  </Button>
                </Flex>
              </Flex>

              <Separator />

              <Flex direction="column" gap="2">
                <Text>Primary Color</Text>

                <Flex gap="1" wrap="wrap" className="max-w-[25rem]">
                  {Object.entries(themeColorPresets).map(([name, hex]) => {
                    const selected = primaryRgb === parseColor(hex).replace(/\s/g, "");
                    const label = name[0].toUpperCase() + name.slice(1);

                    return (
                      <Box
                        key={name}
                        p="1"
                        className={selected ? "border" : "border border-transparent"}
                      >
                        <Button
                          className="w-10 min-h-10"
                          variant="solid"
                          color={hex}
                          aria-label={label}
                          aria-pressed={selected}
                          title={label}
                          onClick={() => onPrimaryChange?.(hex)}
                        />
                      </Box>
                    );
                  })}
                </Flex>
              </Flex>

              <Flex gap="4" wrap="wrap" align="end" mt="2">
                <Flex gap="2" align="end">
                  <Input.Root
                    type="color"
                    value={gray}
                    variant="outlined"
                    onInput={(event) =>
                      onGrayChange?.(event.currentTarget.value)
                    }
                    className="w-16 [&_.input-field]:h-8 [&_.input-field]:p-1"
                  >
                    <Input.Label position="top">gray</Input.Label>
                  </Input.Root>
                  <Text as="span" size="sm" className="self-end pb-2 font-mono">
                    {gray}
                  </Text>
                </Flex>

                <Flex gap="2" align="end">
                  <Input.Root
                    type="range"
                    min={0}
                    max={100}
                    value={mix}
                    aria-valuetext={`${mix}% primary`}
                    variant="outlined"
                    onChange={(event) =>
                      onMixChange?.(event.target.valueAsNumber)
                    }
                    className="w-36 [&_.input-field]:h-8 [&_.input-field]:accent-[rgb(var(--primary))]"
                  >
                    <Input.Label position="top">Mix percentage</Input.Label>
                  </Input.Root>
                  <Text
                    as="span"
                    size="sm"
                    className="min-w-10 self-end pb-2 tabular-nums"
                  >
                    {mix}%
                  </Text>
                </Flex>

                <Flex gap="2" align="end">
                  <Input.Root
                    type="range"
                    min={0}
                    max={100}
                    value={transparency}
                    aria-valuetext={`${transparency}% transparent`}
                    variant="outlined"
                    onChange={(event) =>
                      onTransparencyChange?.(event.target.valueAsNumber)
                    }
                    className="w-36 [&_.input-field]:h-8 [&_.input-field]:accent-[rgb(var(--primary))]"
                  >
                    <Input.Label position="top">Transparency</Input.Label>
                  </Input.Root>
                  <Text
                    as="span"
                    size="sm"
                    className="min-w-10 self-end pb-2 tabular-nums"
                  >
                    {transparency}%
                  </Text>
                </Flex>

                <Flex gap="2" align="end">
                  <Input.Root
                    type="range"
                    min={0}
                    max={12}
                    value={blur}
                    aria-valuetext={`${blur} pixels`}
                    variant="outlined"
                    onChange={(event) =>
                      onBlurChange?.(event.target.valueAsNumber)
                    }
                    className="w-36 [&_.input-field]:h-8 [&_.input-field]:accent-[rgb(var(--primary))]"
                  >
                    <Input.Label position="top">Blur</Input.Label>
                  </Input.Root>
                  <Text as="span" size="sm" className="min-w-10 self-end pb-2 tabular-nums">
                    {blur}px
                  </Text>
                </Flex>
              </Flex>

              <Separator />

              <Flex direction="column" gap="2" className="flex-1">
                <Text>Radius</Text>

                <Flex gap="1" wrap="wrap" className="flex-1">
                  {radii.map((rad) => (
                    <Button
                      key={rad}
                      radius="md"
                      variant="outlined"
                      className="flex-1"
                      style={{ padding: 8, maxWidth: 50, maxHeight: 50 }}
                      onClick={() => onRadiusChange?.(rad)}
                    >
                      <Box
                        radius="none"
                        radius-tl={rad}
                        style={{
                          height: 30,
                          borderTopWidth: rad === radius ? 3 : 1,
                          borderLeftWidth: rad === radius ? 3 : 1,
                          borderColor:
                            rad !== radius
                              ? appearance === "dark"
                                ? "white"
                                : "black"
                              : "",
                        }}
                      />
                    </Button>
                  ))}
                </Flex>
              </Flex>

              <Separator />

              <Flex direction="column" gap="2">
                <Text>Shadow</Text>

                <Flex gap="2" wrap="wrap" role="group" aria-label="Shadow">
                  {shadows.map((level) => (
                    <Button
                      key={level}
                      variant={shadow === level ? "solid" : "outlined"}
                      aria-pressed={shadow === level}
                      onClick={() => onShadowChange?.(level)}
                    >
                      {level === "none" ? "None" : level.toUpperCase()}
                    </Button>
                  ))}
                </Flex>
              </Flex>

              <Separator />

              <Flex direction="column" gap="2">
                <Text>Spacing</Text>

                <Flex gap="2" wrap="wrap">
                  {spacings.map((space) => (
                    <Button
                      key={space}
                      onClick={() => onSpacingChange?.(space)}
                    >
                      <Panel
                        px="4"
                        color={space === spacing ? "primary" : undefined}
                        shadow="none"
                        spacing={space}
                        variant="outlined"
                      >
                        <Text>{space.toUpperCase()}</Text>
                      </Panel>
                    </Button>
                  ))}
                </Flex>
              </Flex>
            </Flex>
          </Panel>
        </Portal.Content>
      </Portal.Root>
    </>
  );
}
