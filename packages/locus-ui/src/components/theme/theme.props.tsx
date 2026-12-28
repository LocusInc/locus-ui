import { PropDef } from "../../props";
import { radii } from "../../props/radius.prop";
import { roundness } from "../../props/roundness.prop";
import { shadows } from "../../props/shadow.prop";
import { spacingValues } from "../../props/spacing.prop";

const appearances = ["inherit", "light", "dark", "system"] as const;

const ThemePropsDefs = {
  /** Follow the system, inherit a parent theme, or use a fixed color scheme. */
  appearance: {
    type: "enum",
    values: appearances,
    default: "inherit",
  } satisfies PropDef<(typeof appearances)[number]>,

  radius: {
    type: "enum",
    values: radii,
    default: "md",
  } satisfies PropDef<(typeof radii)[number]>,

  roundness: {
    type: "enum",
    values: roundness,
    default: "3",
  } satisfies PropDef<(typeof roundness)[number]>,

  spacing: {
    type: "enum",
    values: spacingValues,
    default: "md",
  } satisfies PropDef<(typeof spacingValues)[number]>,

  gray: {
    type: "string",
  } satisfies PropDef,

  mix: {
    type: "number",
  } satisfies PropDef,

  shadow: {
    type: "enum",
    values: shadows,
    default: "md",
  } satisfies PropDef<(typeof shadows)[number]>,

  blur: {
    type: "number",
    default: 2,
  } satisfies PropDef,

  transparency: {
    type: "number",
  } satisfies PropDef,

  primary: {
    type: "string",
  } satisfies PropDef,

  secondary: {
    type: "string",
  } satisfies PropDef,

  tertiary: {
    type: "string",
  } satisfies PropDef,
};

export { ThemePropsDefs };
