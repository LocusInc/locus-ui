"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { Text } from "../../text";

type CheckBoxGroupLabelProps = ComponentPropsWithoutRef<"legend">;

const CheckBoxGroupLabel = forwardRef<HTMLLegendElement, CheckBoxGroupLabelProps>(
  ({ children, className, ...props }, ref) => (
    <legend {...props} ref={ref} className={clsx("checkbox-group-label", className)}>
      <Text as="span">{children}</Text>
    </legend>
  ),
);

CheckBoxGroupLabel.displayName = "CheckBoxGroup.Label";

export type { CheckBoxGroupLabelProps };
export { CheckBoxGroupLabel };
