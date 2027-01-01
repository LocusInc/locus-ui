import { GetPropDefTypes, PropDef } from "../../../props";

const labelPositions = ["top", "left", "right", "bottom"] as const;

type LabelPosition = (typeof labelPositions)[number];

const RadioLabelPropDefs = {
  /**
   * Sets the position of the label relative to the radio button.
   *
   * @example position="left" // positions the label to the left of the radio button
   * @example position="top" // positions the label above the radio button
   */
  position: {
    type: "enum",
    values: labelPositions,
    dataAttr: "position",
  } satisfies PropDef<LabelPosition>,
} as const;

type RadioLabelInternalProps = GetPropDefTypes<typeof RadioLabelPropDefs>;

export type { RadioLabelInternalProps, LabelPosition };
export { RadioLabelPropDefs, labelPositions };
