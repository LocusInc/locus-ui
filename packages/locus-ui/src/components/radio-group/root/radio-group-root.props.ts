import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";
import { RadioRootPropsDefs } from "../../radio/root/radio-root.props";

const RadioGroupRootPropsDefs = {
  /**
   * Sets the variant style of the radio group ("solid", "outlined", or "muted").
   */
  variant: RadioRootPropsDefs.variant,
  highContrast: RadioRootPropsDefs.highContrast,

  /** Arrange the options vertically or horizontally. */
  direction: {
    type: "enum",
    values: ["column", "row"],
    default: "column",
    dataAttr: "direction",
  } satisfies PropDef<"column" | "row">,

  /** Selected value when controlled. */
  value: {
    type: "string",
  } satisfies PropDef<string>,

  /** Initial selection restored on form reset. */
  defaultValue: {
    type: "string",
  } satisfies PropDef<string>,

  required: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /** Fires once for the newly selected option. */
  onValueChange: {
    type: "function",
  } as FunctionPropDef<(value: string) => void>,
} as const;

type RadioGroupRootInternalProps = GetPropDefTypes<
  typeof RadioGroupRootPropsDefs
>;

export type { RadioGroupRootInternalProps };
export { RadioGroupRootPropsDefs };
