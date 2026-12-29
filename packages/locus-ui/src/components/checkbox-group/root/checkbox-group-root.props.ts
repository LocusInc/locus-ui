import {
  ArrayPropDef,
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";
import { CheckboxRootPropsDefs } from "../../checkbox/root/checkbox-root.props";

const CheckBoxGroupRootPropsDefs = {
  /**
   * Sets the variant style of the checkbox group ("solid", "outlined", or "muted").
   */
  variant: CheckboxRootPropsDefs.variant,
  highContrast: CheckboxRootPropsDefs.highContrast,
  readonly: CheckboxRootPropsDefs.readonly,

  /** Arrange the checkboxes vertically or horizontally. */
  direction: {
    type: "enum",
    values: ["column", "row"],
    default: "column",
    dataAttr: "direction",
  } satisfies PropDef<"column" | "row">,

  /** Controlled selection. */
  value: {
    type: "array",
  } as ArrayPropDef<string>,

  /** Initial selection restored on form reset. */
  defaultValue: {
    type: "array",
  } as ArrayPropDef<string>,

  /** All selected values after a checkbox changes. */
  onValueChange: {
    type: "function",
  } as FunctionPropDef<(value: string[]) => void>,
} as const;

type CheckBoxGroupRootInternalProps = GetPropDefTypes<
  typeof CheckBoxGroupRootPropsDefs
>;

export { CheckBoxGroupRootPropsDefs };
export type { CheckBoxGroupRootInternalProps };
