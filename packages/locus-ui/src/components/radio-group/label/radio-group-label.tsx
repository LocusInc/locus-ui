"use client";

import clsx from "clsx";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { Text } from "../../text";

type RadioGroupLabelProps = ComponentPropsWithoutRef<"legend">;

const RadioGroupLabel = forwardRef<HTMLLegendElement, RadioGroupLabelProps>(
  ({ children, className, ...props }, ref) => (
    <legend {...props} ref={ref} className={clsx("radio-group-label", className)}>
      <Text as="span">{children}</Text>
    </legend>
  ),
);

RadioGroupLabel.displayName = "RadioGroup.Label";

export type { RadioGroupLabelProps };
export { RadioGroupLabel };
