import { CSSProperties } from "react";
import { parseColor } from "../../utils/parse-color";

export const ThemeColors = [
  "gray",
  "primary",
  "secondary",
  "tertiary",
  "success",
  "danger",
  "warning",
  "info",
] as const;

export type ThemeColors = Record<(typeof ThemeColors)[number], string> & {
  mix: number;
  transparency: number;
};

export interface ThemeColorConfig {
  light?: Partial<ThemeColors>;
  dark?: Partial<ThemeColors>;
}

export type ThemeColorProp = Partial<ThemeColors> | ThemeColorConfig;

export const themeColorPresets = {
  red: "#ff0000",
  orange: "#ff7f00",
  yellow: "#ffff00",
  green: "#008000",
  blue: "#0000ff",
  purple: "#8b00ff",
  gray: "#808080",
  maroon: "#800000",
  magenta: "#ff00ff",
  cyan: "#00ffff",
  lime: "#00ff00",
  navy: "#000080",
  teal: "#008080",
  white: "#ffffff",
} as const;

const graySteps = {
  dark: [-86, -80, -72, -64, -54, -39, -23, -5, 16, 33, 66, 92],
  light: [97, 92, 85, 77, 67, 50, 30, 9, -8, -24, -51, -83],
};

const defaultColors: ThemeColors = {
  gray: "#808080",
  primary: "#fc7f0a",
  secondary: "#0b50e3",
  tertiary: "#d602ed",
  success: "#00c70d",
  danger: "#e80927",
  warning: "#e08e09",
  info: "#14adfa",
  mix: 30,
  transparency: 0,
};

function clampPercentage(value: number, fallback: number): number {
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : fallback;
}

export function resolveColors(
  appearance: "light" | "dark",
  colors?: ThemeColorProp,
  inherited?: Partial<ThemeColors>,
): ThemeColors {
  const defaults = defaultColors;
  const resolved = { ...defaults };
  const byAppearance =
    colors && ("light" in colors || "dark" in colors) ? colors : undefined;
  const selected = byAppearance
    ? byAppearance[appearance]
    : (colors as Partial<ThemeColors> | undefined);
  const alternate = byAppearance?.[appearance === "light" ? "dark" : "light"];

  function resolveColor<Key extends keyof ThemeColors>(key: Key) {
    resolved[key] =
      selected?.[key] ?? alternate?.[key] ?? inherited?.[key] ?? defaults[key];
  }

  resolveColor("mix");
  resolveColor("transparency");

  for (const key of ThemeColors) {
    resolveColor(key);

    const value = resolved[key];

    if (Object.hasOwn(themeColorPresets, value)) {
      resolved[key] =
        themeColorPresets[value as keyof typeof themeColorPresets];
    }
  }

  const gray = resolved.gray;

  if (/^#[0-9a-f]{3}$/i.test(gray)) {
    resolved.gray = gray.replace(/[0-9a-f]/gi, (channel) => channel.repeat(2));
  } else if (/^#[0-9a-f]{6}$/i.test(gray)) {
    resolved.gray = gray;
  } else {
    resolved.gray = defaults.gray;
  }

  resolved.mix = clampPercentage(resolved.mix, defaults.mix);
  resolved.transparency = clampPercentage(
    resolved.transparency,
    defaults.transparency,
  );

  return resolved;
}

export function themeColorsToStyle(
  appearance: "light" | "dark",
  colors: ThemeColors,
): CSSProperties & Record<`--${string}`, string> {
  const style: Record<`--${string}`, string> = {
    "--mix-percentage": `${colors.mix}%`,
    "--transparency": `${colors.transparency}%`,
  };

  for (const color of ThemeColors) {
    style[`--${color}`] = parseColor(colors[color]);
  }

  const steps = graySteps[appearance];
  const mixRatio = colors.mix / 100;
  const remainingGray = 1 - mixRatio;
  const levelMixRatios: Partial<Record<number, number>> = {
    9: 1 - remainingGray ** 8,
    10: 1 - remainingGray ** 4,
    11: 1 - remainingGray ** (appearance === "dark" ? 3 : 2),
    12: mixRatio ** 2,
  };

  for (const [index, weight] of steps.entries()) {
    const level = index + 1;
    const shade = weight < 0 ? "black" : "white";
    const mixRatioForLevel = levelMixRatios[level];

    if (mixRatioForLevel !== undefined) {
      style[`--palette-mix-${level}`] =
        `${Math.round(mixRatioForLevel * 10000) / 100}%`;
    }

    const levelMix =
      mixRatioForLevel === undefined
        ? "var(--mix-percentage)"
        : `var(--palette-mix-${level})`;

    for (const color of ThemeColors) {
      style[`--${color}-${level}`] =
        color === "gray"
          ? `color-mix(in srgb, rgb(var(--gray)), ${shade} ${Math.abs(weight)}%)`
          : `color-mix(in srgb, var(--gray-${level}), rgb(var(--${color})) ${levelMix})`;
    }
  }

  return style;
}
