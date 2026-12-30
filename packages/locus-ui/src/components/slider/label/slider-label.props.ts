import { GetPropDefTypes, PropDef } from "../../../props";

const labelPositions = ["top", "left", "right", "bottom"] as const;

const SliderLabelPropDefs = {
  position: {
    type: "enum",
    values: labelPositions,
    dataAttr: "position",
    default: "left",
  } satisfies PropDef<(typeof labelPositions)[number]>,
} as const;

type SliderLabelInternalProps = GetPropDefTypes<typeof SliderLabelPropDefs>;

export type { SliderLabelInternalProps };
export { SliderLabelPropDefs };
