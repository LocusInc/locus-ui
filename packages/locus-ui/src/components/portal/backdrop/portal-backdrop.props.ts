import { PropDef } from "../../../props";

const variants = ["clear", "shadow", "blurred"] as const;

const PortalBackdropPropsDefs = {
  /**
   * The visual style variant of the backdrop.
   *
   * @example variant="blurred" // Applies a blurred effect to the backdrop
   * @default "clear"
   */
  variant: {
    type: "enum",
    values: variants,
    default: "clear",
    dataAttr: "variant",
  } satisfies PropDef<(typeof variants)[number]>,
};

type PortalBackdropInternalProps = {
  /**
   * The visual style variant of the backdrop.
   *
   * @example variant="blurred" // Applies a blurred effect to the backdrop
   * @default "clear"
   */
  variant?: (typeof variants)[number];
};

export type { PortalBackdropInternalProps };
export { PortalBackdropPropsDefs };
