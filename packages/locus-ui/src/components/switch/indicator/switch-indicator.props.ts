import { GetPropDefTypes, PropDef } from "../../../props";
import { SwitchVariants } from "../root/switch-root.props";

const SwitchIndicatorPropDefs = {
  /**
   * Sets the variant style of the switch ("solid", "outlined", or "muted").
   */
  variant: {
    type: "enum",
    values: SwitchVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof SwitchVariants)[number]>,
} as const;

type SwitchIndicatorInternalProps = GetPropDefTypes<
  typeof SwitchIndicatorPropDefs
>;

export type { SwitchIndicatorInternalProps };
export { SwitchIndicatorPropDefs };
