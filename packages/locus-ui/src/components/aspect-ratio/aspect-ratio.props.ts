import type { GetPropDefTypes, PropDef } from "../../props/prop-def";

const fits = ["cover", "contain", "fill", "none", "scale-down"] as const;

const AspectRatioPropsDefs = {
  /**
   * Preferred width divided by height. Defaults to a square.
   * @example ratio={16 / 9}
   * @example ratio={{ initial: "1/1", md: "16/9" }}
   */
  ratio: {
    type: "string | number",
    className: "lcs-ratio",
    responsive: true,
  } satisfies PropDef<string | number>,

  /** How images and videos fit the frame. Defaults to cover. */
  fit: {
    type: "enum",
    values: fits,
    default: "cover",
    dataAttr: "fit",
  } satisfies PropDef<(typeof fits)[number]>,

  /** CSS object position for images and videos, centered by default. */
  position: {
    type: "string",
    cssProperty: "--lcs-media-position",
    default: "center",
  } satisfies PropDef<string>,
} as const;

type AspectRatioInternalProps = GetPropDefTypes<typeof AspectRatioPropsDefs>;

export { AspectRatioPropsDefs };
export type { AspectRatioInternalProps };
