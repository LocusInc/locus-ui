"use client";

import { useEffect, useId, useRef, useState } from "react";
import { shadows } from "../../props/shadow.prop";
import { parseColor } from "../../utils/parse-color";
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
    resolvedAppearance,
    onAppearanceChange,
    radius,
    onRadiusChange,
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
  const selectedMode =
    appearance === "inherit" ? resolvedAppearance : appearance;
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const radii = [
    ["none", "No radius"],
    ["xs", "Extra small radius"],
    ["sm", "Small radius"],
    ["md", "Medium radius"],
    ["lg", "Large radius"],
    ["xl", "Extra large radius"],
    ["full", "Full radius"],
  ] as const;

  const spacings = ["xs", "sm", "md", "lg", "xl"] as const;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target;
      const control = visible ? dialogRef.current : triggerRef.current;

      if (
        !event.altKey ||
        event.code !== "KeyT" ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.defaultPrevented ||
        event.repeat ||
        event.isComposing ||
        !control ||
        control.closest("[inert]") ||
        (target instanceof HTMLElement &&
          (target.isContentEditable ||
            target.closest('input, textarea, select, [role="textbox"]')))
      ) {
        return;
      }

      event.preventDefault();
      setVisible((open) => !open);
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [visible]);

  return (
    <Portal.Root modal open={visible} onOpenChange={setVisible}>
      <Portal.Trigger asChild>
        <Button
          ref={triggerRef}
          size="sm"
          variant="outlined"
          highContrast
          aria-keyshortcuts="Alt+T"
          title="Theme settings (Alt+T)"
          style={{
            position: "fixed",
            bottom: 16,
            right: 16,
            zIndex: 9999,
            backgroundColor: "var(--gray-2)",
          }}
        >
          Theme
        </Button>
      </Portal.Trigger>
      <Portal.Backdrop variant="shadow" />
      <Portal.Content
        ref={dialogRef}
        position={position}
        aria-labelledby={titleId}
      >
        <Panel
          className="theme-control"
          variant="solid"
          opacity={100}
          p="4"
          style={{
            margin: "1rem",
            width: "40rem",
            maxWidth: "calc(100dvw - 2rem)",
            maxHeight: "calc(100dvh - 2rem)",
            overflowY: "auto",
          }}
        >
          <Flex direction="column" gap="2">
            <Flex justify="between" align="center" wrap="wrap">
              <Text as="h2" id={titleId} size="lg" weight="semibold">
                Theme settings
              </Text>
              <Portal.Close asChild>
                <Button variant="clear" highContrast>
                  Close
                </Button>
              </Portal.Close>
            </Flex>

            <Flex align="center" justify="between" wrap="wrap" gap="2">
              <Text>Appearance</Text>
              <Flex gap="2" wrap="wrap" role="group" aria-label="Appearance">
                {(["light", "dark", "system"] as const).map((mode) => (
                  <Button
                    key={mode}
                    variant={selectedMode === mode ? "solid" : "outlined"}
                    highContrast
                    opacity={100}
                    aria-pressed={selectedMode === mode}
                    onClick={() => onAppearanceChange?.(mode)}
                  >
                    {mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </Button>
                ))}
              </Flex>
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

            <Flex
              gap="4"
              wrap="wrap"
              role="group"
              aria-label="Theme adjustments"
            >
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

            <Flex direction="column" gap="2">
              <Text>Radius</Text>

              <Flex gap="2" wrap="wrap" role="group" aria-label="Radius">
                {radii.map(([rad, label]) => (
                  <Button
                    key={rad}
                    variant="outlined"
                    highContrast
                    aria-label={label}
                    aria-pressed={rad === radius}
                    title={label}
                    style={{ padding: 8 }}
                    onClick={() => onRadiusChange?.(rad)}
                  >
                    <span
                      aria-hidden="true"
                      className="theme-radius-preview"
                      data-radius-tl={rad}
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
                    highContrast
                    opacity={100}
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
                    highContrast
                    opacity={100}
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
  );
}

interface ThemeSwatchesProps {
  label: string;
  columns: number;
  presets: Record<string, string>;
  value: string;
  onChange?: (color: string) => void;
}

function ThemeSwatches({
  label,
  columns,
  presets,
  value,
  onChange,
}: ThemeSwatchesProps) {
  const swatchSize = 40;
  const gap = 12;
  const rowWidth = columns * swatchSize + (columns - 1) * gap;
  const selectedRgb = parseColor(value).replace(/\s/g, "");

  return (
    <Flex direction="column" gap="2" role="group" aria-label={label}>
      <Text>{label}</Text>
      <Flex wrap="wrap" style={{ gap, maxWidth: rowWidth }}>
        {Object.entries(presets).map(([name, hex]) => {
          const selected = selectedRgb === parseColor(hex).replace(/\s/g, "");
          const title = name[0].toUpperCase() + name.slice(1);

          return (
            <Button
              key={name}
              style={{ minWidth: swatchSize, minHeight: swatchSize }}
              className="theme-swatch"
              opacity={100}
              variant="solid"
              color={hex}
              aria-label={title}
              aria-pressed={selected}
              title={title}
              onClick={() => onChange?.(hex)}
            >
              <span className="theme-swatch-label">{title}</span>
            </Button>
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

function ThemeSlider({
  label,
  value,
  unit,
  max,
  valueText,
  onValueChange,
}: ThemeSliderProps) {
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
      <Text
        as="span"
        size="sm"
        className="min-w-10 tabular-nums"
        style={{ lineHeight: "24px" }}
      >
        {value}
        {unit}
      </Text>
    </Flex>
  );
}
