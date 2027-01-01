import { forwardRef } from "react";
import { RadioIndicator } from "./indicator/radio-indicator";
import { RadioLabel } from "./label/radio-label";
import { RadioRoot, RadioRootProps } from "./root/radio-root";

// Attach the parts to a wrapper so server components never mutate a client reference.
const RadioComponent = forwardRef<HTMLInputElement, RadioRootProps>(
  (props, ref) => <RadioRoot {...props} ref={ref} />,
);

RadioComponent.displayName = "Radio";

export const Radio = Object.assign(RadioComponent, {
  Root: RadioRoot,
  Label: RadioLabel,
  Indicator: RadioIndicator,
});
