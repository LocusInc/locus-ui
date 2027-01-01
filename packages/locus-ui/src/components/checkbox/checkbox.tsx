import { forwardRef } from "react";
import { CheckboxIndicator } from "./indicator/checkbox-indicator";
import { CheckboxLabel } from "./label/checkbox-label";
import { CheckboxRoot, CheckboxRootProps } from "./root/checkbox-root";

const CheckboxComponent = forwardRef<HTMLInputElement, CheckboxRootProps>(
  (props, ref) => <CheckboxRoot {...props} ref={ref} />,
);

CheckboxComponent.displayName = "Checkbox";

export const Checkbox = Object.assign(CheckboxComponent, {
  Root: CheckboxRoot,
  Label: CheckboxLabel,
  Indicator: CheckboxIndicator,
});
