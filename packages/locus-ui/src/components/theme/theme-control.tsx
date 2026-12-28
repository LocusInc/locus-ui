"use client";

import { useEffect, useState } from "react";
import { shadows } from "../../props/shadow.prop";
import { parseColor } from "../../utils/parse-color";
import { Box } from "../box";
import { Button } from "../button";
import { Flex } from "../flex";
import { Panel } from "../panel";
import { Portal } from "../portal";
import { Separator } from "../separator";
import { Slider } from "../slider";
import { Text } from "../text";
import { themeColorPresets } from "./theme-colors";
import { useTheme } from "./theme-context";

const grayPresets = {
  "Light gray": "#b0b0b0",
  "Neutral gray": themeColorPresets.gray,
  "Dark gray": "#585858",
  "Warm gray": "#94877c",
  "Blue gray": "#788698",
  "Sage gray": "#7e9085",
} as const;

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
  const nextAppearance = appearance === "dark" ? "light" : "dark";
  const toggleLabel = `Switch to ${nextAppearance} mode`;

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
            m="4"
            p="4"
            style={{
              width: "40rem",
              maxWidth: "calc(100dvw - 2rem)",
              maxHeight: "calc(100dvh - 2rem)",
              overflowY: "auto",
            }}
          >
            <Flex direction="column" gap="2">
              <Flex justify="between" align="center">
                <Text className="text-lg font-bold">Theme Control</Text>

                <Button
                  type="button"
                  variant="clear"
                  aria-label={toggleLabel}
                  title={toggleLabel}
                  onClick={() => onAppearanceChange?.(nextAppearance)}
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 36,
                    height: 36,
                    padding: 0,
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {nextAppearance === "light" ? (
                      <>
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                      </>
                    ) : (
                      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
                    )}
                  </svg>
                </Button>
              </Flex>

              <Separator variant="solid" />

              <Flex gap="4" wrap="wrap" align="start">
                <ThemeSwatches
                  label="Primary Color"
                  columns={7}
                  presets={themeColorPresets}
                  value={primary}
                  onChange={onPrimaryChange}
                />
                <ThemeSwatches
                  label="Gray"
                  columns={3}
                  presets={grayPresets}
                  value={gray}
                  onChange={onGrayChange}
                />
              </Flex>

              <Separator variant="solid" />

              <Flex gap="4" wrap="wrap" role="group" aria-label="Theme adjustments">
                <ThemeSlider
                  label="Mix percentage"
                  value={mix}
                  unit="%"
                  max={100}
                  valueText={`${mix}% primary`}
                  onValueChange={onMixChange}
                />
                <ThemeSlider
                  label="Transparency"
                  value={transparency}
                  unit="%"
                  max={100}
                  valueText={`${transparency}% transparent`}
                  onValueChange={onTransparencyChange}
                />
                <ThemeSlider
                  label="Blur"
                  value={blur}
                  unit="px"
                  max={12}
                  valueText={`${blur} pixels`}
                  onValueChange={onBlurChange}
                />
              </Flex>

              <Separator variant="solid" />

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

              <Separator variant="solid" />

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

              <Separator variant="solid" />

              <Flex direction="column" gap="2">
                <Text>Spacing</Text>

                <Flex gap="2" wrap="wrap" role="group" aria-label="Spacing">
                  {spacings.map((space) => (
                    <Button
                      key={space}
                      variant={spacing === space ? "solid" : "outlined"}
                      aria-pressed={spacing === space}
                      onClick={() => onSpacingChange?.(space)}
                    >
                      {space.toUpperCase()}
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

interface ThemeSwatchesProps {
  label: string;
  columns: number;
  presets: Record<string, string>;
  value: string;
  onChange?: (color: string) => void;
}

function ThemeSwatches({ label, columns, presets, value, onChange }: ThemeSwatchesProps) {
  const swatchSize = 40;
  const padding = 4;
  const gap = 4;
  const rowWidth = columns * (swatchSize + 2 * (padding + 1)) + (columns - 1) * gap;
  const selectedRgb = parseColor(value).replace(/\s/g, "");

  return (
    <Flex direction="column" gap="2" role="group" aria-label={label}>
      <Text>{label}</Text>
      <Flex wrap="wrap" style={{ gap, maxWidth: rowWidth }}>
        {Object.entries(presets).map(([name, hex]) => {
          const selected = selectedRgb === parseColor(hex).replace(/\s/g, "");
          const title = name[0].toUpperCase() + name.slice(1);

          return (
            <Box
              key={name}
              style={{
                padding,
                border: "1px solid",
                borderColor: selected ? "var(--gray-12)" : "transparent",
              }}
            >
              <Button
                style={{ display: "block", width: swatchSize, height: swatchSize, padding: 0 }}
                variant="solid"
                color={hex}
                aria-label={title}
                aria-pressed={selected}
                title={title}
                onClick={() => onChange?.(hex)}
              />
            </Box>
          );
        })}
      </Flex>
    </Flex>
  );
}

interface ThemeSliderProps {
  label: string;
  value: number;
  unit: "%" | "px";
  max: number;
  valueText: string;
  onValueChange?: (value: number) => void;
}

function ThemeSlider({ label, value, unit, max, valueText, onValueChange }: ThemeSliderProps) {
  return (
    <Flex gap="2" align="end" style={{ flex: "1 1 10rem" }}>
      <Slider.Root
        variant="outlined"
        min={0}
        max={max}
        value={value}
        aria-valuetext={valueText}
        onValueChange={onValueChange}
        style={{ flex: 1 }}
      >
        <Slider.Label position="top">{label}</Slider.Label>
      </Slider.Root>
      <Text as="span" size="sm" className="min-w-10 tabular-nums" style={{ lineHeight: "24px" }}>
        {value}{unit}
      </Text>
    </Flex>
  );
}
