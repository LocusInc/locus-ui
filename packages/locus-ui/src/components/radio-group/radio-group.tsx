import { forwardRef } from "react";
import { RadioGroupLabel } from "./label/radio-group-label";
import { RadioGroupRoot, RadioGroupRootProps } from "./root/radio-group-root";

const RadioGroupComponent = forwardRef<HTMLFieldSetElement, RadioGroupRootProps>(
  (props, ref) => <RadioGroupRoot {...props} ref={ref} />,
);

RadioGroupComponent.displayName = "RadioGroup";

export const RadioGroup = Object.assign(RadioGroupComponent, {
  Root: RadioGroupRoot,
  Label: RadioGroupLabel,
});
