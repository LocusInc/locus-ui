"use client";

import clsx from "clsx";
import {
  forwardRef,
  HTMLAttributes,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { GetProps } from "../../utils/get-props";
import {
  resolveColors,
  ThemeColorProp,
  ThemeColors,
  themeColorsToStyle,
} from "./theme-colors";
import {
  ThemeAppearance,
  ThemeContext,
  ThemeContextProps,
  ThemeRadius,
  ThemeShadow,
  ThemeRoundness,
} from "./theme-context";
import { ThemePropsDefs } from "./theme.props";

export type ThemeProps = GetProps<typeof ThemePropsDefs> &
  HTMLAttributes<HTMLDivElement> & {
    colors?: ThemeColorProp;
  };

const darkScheme = "(prefers-color-scheme: dark)";

function subscribeToAppearance(notify: () => void) {
  const query = window.matchMedia?.(darkScheme);

  query?.addEventListener("change", notify);

  return () => query?.removeEventListener("change", notify);
}

function prefersDark() {
  return window.matchMedia?.(darkScheme).matches ?? false;
}

function lightFallback() {
  return false;
}

function skipSubscription() {
  return () => {};
}

function useResolvedAppearance(
  appearance: ThemeAppearance,
  inherited: "light" | "dark" = "light",
) {
  const system = appearance === "system";
  const dark = useSyncExternalStore(
    system ? subscribeToAppearance : skipSubscription,
    system ? prefersDark : lightFallback,
    lightFallback,
  );

  if (appearance === "system") {
    return dark ? "dark" : "light";
  }

  return appearance === "inherit" ? inherited : appearance;
}

function mergeColorProps(
  colors: ThemeColorProp | undefined,
  colorProps: Partial<ThemeColors>,
): ThemeColorProp {
  const definedProps = Object.fromEntries(
    Object.entries(colorProps).filter(([, value]) => value != null),
  );

  if (colors && ("light" in colors || "dark" in colors)) {
    return {
      light: { ...colors.light, ...definedProps },
      dark: { ...colors.dark, ...definedProps },
    };
  }

  return { ...colors, ...definedProps };
}

function useThemeColors(
  appearance: "light" | "dark",
  colors: ThemeColorProp | undefined,
  { primary, secondary, tertiary, gray, mix, transparency }: Partial<ThemeColors>,
  inherited?: ThemeContextProps["resolvedColors"],
) {
  const resolvedColors = useMemo(() => {
    const localColors = mergeColorProps(colors, {
      primary,
      secondary,
      tertiary,
      gray,
      mix,
      transparency,
    });

    return {
      light: resolveColors("light", localColors, inherited?.light),
      dark: resolveColors("dark", localColors, inherited?.dark),
    };
  }, [colors, primary, secondary, tertiary, gray, mix, transparency, inherited]);

  return useMemo(() => {
    const active = resolvedColors[appearance];

    return {
      primary: active.primary,
      secondary: active.secondary,
      tertiary: active.tertiary,
      gray: active.gray,
      mix: active.mix,
      transparency: active.transparency,
      resolvedColors,
    };
  }, [appearance, resolvedColors]);
}

function useThemeStyle(
  appearance: "light" | "dark",
  colors: ThemeColors,
  blur: number,
  shadow: ThemeShadow,
) {
  const palette = useMemo(
    () => themeColorsToStyle(appearance, colors),
    [appearance, colors],
  );

  return useMemo(() => ({
    ...palette,
    "--theme-shadow": `var(--lcs-shadow-${shadow})`,
    "--theme-blur": blur > 0 ? `blur(${blur}px)` : "none",
    // An invalid custom property lets translucent fills use the CSS fallback.
    "--opaque-filter": colors.transparency > 0 ? "initial" : "none",
  }), [palette, colors.transparency, blur, shadow]);
}

const Theme = forwardRef<HTMLDivElement, ThemeProps>((props, ref) => {
  const context = useContext(ThemeContext);
  const isRoot = context === undefined;

  if (isRoot) {
    return <ThemeRoot {...props} ref={ref} />;
  }

  return <ThemeSub {...props} ref={ref} />;
});

Theme.displayName = "Theme";

const ThemeRoot = forwardRef<HTMLDivElement, ThemeProps>((props, ref) => {
  const {
    appearance: themeAppearance,
    radius: themeRadius,
    roundness: themeRoundness,
    spacing: themeSpacing,
    primary: themePrimary,
    secondary: themeSecondary,
    tertiary: themeTertiary,
    gray: themeGray,
    mix: themeMix,
    shadow: themeShadow = ThemePropsDefs.shadow.default,
    blur: themeBlur = ThemePropsDefs.blur.default,
    transparency: themeTransparency,
    colors,

    children,
    style,
    ...rest
  } = props;

  const [appearance, setAppearance] = useState<ThemeAppearance>(
    themeAppearance ?? "light",
  );
  const [radius, setRadius] = useState<ThemeRadius>(themeRadius ?? "md");
  const [roundness, setRoundness] = useState<ThemeRoundness>(
    themeRoundness ?? "3",
  );
  const [spacing, setSpacing] = useState(themeSpacing ?? "md");
  const [primaryOverride, setPrimary] = useState(themePrimary);
  const [secondaryOverride, setSecondary] = useState(themeSecondary);
  const [tertiaryOverride, setTertiary] = useState(themeTertiary);
  const [grayOverride, setGray] = useState(themeGray);
  const [mixOverride, setMix] = useState(themeMix);
  const [shadowOverride, setShadow] = useState<ThemeShadow>();
  const shadow = shadowOverride ?? themeShadow;
  const [blurOverride, setBlur] = useState<number>();
  const blur = blurOverride ?? themeBlur;
  const [transparencyOverride, setTransparency] = useState(themeTransparency);

  useEffect(() => {
    setAppearance(themeAppearance ?? "light");
  }, [themeAppearance]);

  const currentAppearance = useResolvedAppearance(appearance);

  const themeColors = useThemeColors(currentAppearance, colors, {
    primary: primaryOverride,
    secondary: secondaryOverride,
    tertiary: tertiaryOverride,
    gray: grayOverride,
    mix: mixOverride,
    transparency: transparencyOverride,
  });
  const colorStyle = useThemeStyle(
    currentAppearance,
    themeColors.resolvedColors[currentAppearance],
    blur,
    shadow,
  );

  const value = useMemo(
    () => ({
      appearance,
      resolvedAppearance: currentAppearance,
      radius,
      roundness,
      spacing,
      ...themeColors,
      blur,
      shadow,
      colors,
      colorStyle,
      onAppearanceChange: setAppearance,
      onRadiusChange: setRadius,
      onRoundnessChange: setRoundness,
      onSpacingChange: setSpacing,
      onPrimaryChange: setPrimary,
      onSecondaryChange: setSecondary,
      onTertiaryChange: setTertiary,
      onGrayChange: setGray,
      onMixChange: setMix,
      onBlurChange: setBlur,
      onShadowChange: setShadow,
      onTransparencyChange: setTransparency,
    }),
    [
      appearance,
      currentAppearance,
      radius,
      roundness,
      spacing,
      themeColors,
      blur,
      shadow,
      colors,
      colorStyle,
    ],
  );

  return (
    <ThemeContext.Provider value={value}>
      <div
        ref={ref}
        data-appearance={currentAppearance}
        data-theme-radius={radius}
        data-theme-roundness={roundness}
        data-theme-spacing={spacing}
        style={{ colorScheme: currentAppearance, ...colorStyle, ...style }}
        {...rest}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
});

ThemeRoot.displayName = "ThemeRoot";

const ThemeSub = forwardRef<HTMLDivElement, ThemeProps>((props, ref) => {
  const context = useContext(ThemeContext)!;

  const {
    appearance,
    radius,
    roundness,
    spacing,
    colors,
    primary,
    secondary,
    tertiary,
    gray,
    mix,
    transparency,
    blur = context.blur,
    shadow = context.shadow,

    children,
    style,
    ...rest
  } = props;

  const currentAppearance = useResolvedAppearance(
    appearance ?? "inherit",
    context.resolvedAppearance,
  );

  const mergedColors = useMemo(
    () => ({ ...context.colors, ...colors }),
    [context.colors, colors],
  );

  const themeColors = useThemeColors(
    currentAppearance,
    colors,
    { primary, secondary, tertiary, gray, mix, transparency },
    context.resolvedColors,
  );
  const colorStyle = useThemeStyle(
    currentAppearance,
    themeColors.resolvedColors[currentAppearance],
    blur,
    shadow,
  );

  const contextProps: ThemeContextProps = {
    appearance: appearance ?? context.appearance,
    resolvedAppearance: currentAppearance,
    radius: radius ?? context.radius,
    roundness: roundness ?? context.roundness,
    spacing: spacing ?? context.spacing,
    colors: mergedColors,
    ...themeColors,
    blur,
    shadow,
    colorStyle,

    onAppearanceChange: context.onAppearanceChange,
    onRadiusChange: context.onRadiusChange,
    onRoundnessChange: context.onRoundnessChange,
    onSpacingChange: context.onSpacingChange,
    onPrimaryChange: context.onPrimaryChange,
    onSecondaryChange: context.onSecondaryChange,
    onTertiaryChange: context.onTertiaryChange,
    onGrayChange: context.onGrayChange,
    onMixChange: context.onMixChange,
    onBlurChange: context.onBlurChange,
    onShadowChange: context.onShadowChange,
    onTransparencyChange: context.onTransparencyChange,
  };

  return (
    <ThemeContext.Provider value={contextProps}>
      <div
        ref={ref}
        data-appearance={currentAppearance}
        data-theme-radius={radius}
        data-theme-roundness={roundness}
        data-theme-spacing={spacing}
        style={{ colorScheme: currentAppearance, ...colorStyle, ...style }}
        {...rest}
        className={clsx("flex", rest.className)}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
});

ThemeSub.displayName = "ThemeSub";

export { Theme };
