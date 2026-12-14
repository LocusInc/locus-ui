import { ThemeColors } from "../components/theme/theme-colors";
import { parseColor } from "../utils/parse-color";
import { GetPropDefTypes, PropDef } from "./prop-def";

const Colors = [...ThemeColors, "error"] as const;

const ColorPropDef = {
  /**
   * Sets the color of the component.
   *
   * Accepts a theme color, a hex color, or an RGB color. The shared color
   * tokens provide a base color and a 12-step palette.
   *
   * @example color="primary" // primary color
   * @example color="#7BEB34" // hex color
   * @example color="rgb(125, 235, 52)" // rgb color
   * @example color="125, 235, 52" // raw rgb values
   */
  color: {
    type: "enum | string",
    values: Colors,
    dataAttr: "color",
    className: "color",
    transform: parseColor,
  } satisfies PropDef<(typeof Colors)[number]>,
};

type ColorProp = GetPropDefTypes<typeof ColorPropDef>;

export { ColorProp, ColorPropDef, Colors };
