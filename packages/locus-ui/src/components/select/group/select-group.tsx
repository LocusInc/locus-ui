"use client";

import clsx from "clsx";
import * as React from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import {
  SelectGroupInternalProps,
  SelectGroupsPropDefs,
} from "./select-group.props";

interface AllSelectGroupProps extends SelectGroupInternalProps {}

type SelectGroupProps = AllSelectGroupProps &
  React.HTMLAttributes<HTMLDivElement>;

const SelectGroup = React.forwardRef<HTMLDivElement, SelectGroupProps>(
  (props, ref) => {
    const titleId = React.useId();
    const { className, title, style, nativeProps } = getComponentProps(
      props,
      SelectGroupsPropDefs,
    );

    return (
      <div
        ref={ref}
        role="group"
        style={style}
        aria-labelledby={title ? titleId : undefined}
        className={clsx("select-group", className)}
        {...nativeProps}
      >
        {title && <span id={titleId} className="select-group-label">{title}</span>}
        {nativeProps.children}
      </div>
    );
  },
);

SelectGroup.displayName = "Select.Group";

export type { AllSelectGroupProps, SelectGroupProps };
export { SelectGroup };
