import { GetPropDefTypes, PropDef } from "./prop-def";

const shadows = ["none", "xs", "sm", "md", "lg", "xl"] as const;

const ShadowPropDefs = {
  /** Sets the elevation of a surface. Use "none" to disable its shadow. */
  shadow: {
    type: "enum",
    values: shadows,
    default: "theme",
    dataAttr: "shadow",
  } satisfies PropDef<(typeof shadows)[number]>,
};

type ShadowProps = GetPropDefTypes<typeof ShadowPropDefs>;

export type { ShadowProps };
export { shadows, ShadowPropDefs };
