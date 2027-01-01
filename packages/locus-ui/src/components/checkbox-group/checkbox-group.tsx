import { forwardRef } from "react";
import { CheckBoxGroupLabel } from "./label/checkbox-group-label";
import { CheckBoxGroupRoot, CheckBoxGroupRootProps } from "./root/checkbox-group-root";

const CheckBoxGroupComponent = forwardRef<HTMLFieldSetElement, CheckBoxGroupRootProps>(
  (props, ref) => <CheckBoxGroupRoot {...props} ref={ref} />,
);

CheckBoxGroupComponent.displayName = "CheckBoxGroup";

export const CheckBoxGroup = Object.assign(CheckBoxGroupComponent, {
  Root: CheckBoxGroupRoot,
  Label: CheckBoxGroupLabel,
});
