import { GetPropDefTypes } from "../../../props";
import { SliderRootPropsDefs } from "../root/slider-root.props";

const SliderIndicatorPropDefs = {
  variant: SliderRootPropsDefs.variant,
} as const;

type SliderIndicatorInternalProps = GetPropDefTypes<typeof SliderIndicatorPropDefs>;

export type { SliderIndicatorInternalProps };
export { SliderIndicatorPropDefs };
