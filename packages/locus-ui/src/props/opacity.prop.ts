import { GetPropDefTypes, PropDef } from "./prop-def";

const OpacityPropDefs = {
  /**
   * Overrides the opacity of component fills on a scale from 0 to 100.
   *
   * @example opacity={60} // 60% opacity
   */
  opacity: {
    type: "number",
    dataAttr: "opacity",
    dataAttrDefault: "theme",
    cssProperty: "--custom-opacity",
  } satisfies PropDef<number>,
};

type OpacityProps = GetPropDefTypes<typeof OpacityPropDefs>;

export type { OpacityProps };
export { OpacityPropDefs };
