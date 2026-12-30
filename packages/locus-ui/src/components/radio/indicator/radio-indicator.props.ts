import { GetPropDefTypes } from "../../../props";
import { RadioRootPropsDefs } from "../root/radio-root.props";

const RadioIndicatorPropDefs = {
  /**
   * Sets the variant style of the radio indicator ("solid", "outlined", or "muted").
   */
  variant: RadioRootPropsDefs.variant,
} as const;

type RadioIndicatorInternalProps = GetPropDefTypes<
  typeof RadioIndicatorPropDefs
>;

export type { RadioIndicatorInternalProps };
export { RadioIndicatorPropDefs };
