"use client";

import { createContext, type CSSProperties, useContext } from "react";
import { ThemeColorProp, ThemeColors } from "./theme-colors";
import { ThemePropsDefs } from "./theme.props";

export type ThemeAppearance = (typeof ThemePropsDefs.appearance.values)[number];
export type ThemeRadius = (typeof ThemePropsDefs.radius.values)[number];
export type ThemeRoundness = (typeof ThemePropsDefs.roundness.values)[number];
export type ThemeShadow = (typeof ThemePropsDefs.shadow.values)[number];
export type ThemeSpacing = (typeof ThemePropsDefs.spacing.values)[number];
export type ThemeColor = ThemeColors["primary"];

interface ThemeChangeHandlers {
  onAppearanceChange?: (appearance: ThemeAppearance) => void;
  onRadiusChange?: (radius: ThemeRadius) => void;
  onRoundnessChange?: (roundness: ThemeRoundness) => void;
  onSpacingChange?: (spacing: ThemeSpacing) => void;
  onPrimaryChange?: (primary: ThemeColor) => void;
  onSecondaryChange?: (secondary: ThemeColor) => void;
  onTertiaryChange?: (tertiary: ThemeColor) => void;
  onGrayChange?: (gray: string) => void;
  onMixChange?: (mix: number) => void;
  onShadowChange?: (shadow: ThemeShadow) => void;
  onBlurChange?: (blur: number) => void;
  onTransparencyChange?: (transparency: number) => void;
}

interface ThemeContextValue
  extends
    ThemeChangeHandlers,
    Pick<
      ThemeColors,
      "primary" | "secondary" | "tertiary" | "gray" | "mix" | "transparency"
    > {
  shadow: ThemeShadow;
  blur: number;
  appearance: ThemeAppearance;
  resolvedAppearance: "light" | "dark";
  radius: ThemeRadius;
  roundness: ThemeRoundness;
  spacing: ThemeSpacing;
  colors?: ThemeColorProp;
  resolvedColors: Record<"light" | "dark", ThemeColors>;
  colorStyle: CSSProperties;
}

interface ThemeContextProps extends ThemeContextValue, ThemeChangeHandlers {}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("`useTheme` must be used within a `Theme`");
  }
  return context;
}

export type { ThemeContextProps };
export { ThemeContext, useTheme };
