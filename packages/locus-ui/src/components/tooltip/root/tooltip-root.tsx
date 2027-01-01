"use client";

import { Children, FC, HTMLAttributes, isValidElement, useId } from "react";
import { SizeProp } from "../../../props";
import {
  matchesComponent,
  WithOptionalStrictChildren,
} from "../../../utils/filter-children";
import { Portal } from "../../portal";
import {
  TooltipContent,
  TooltipContentProps,
} from "../content/tooltip-content";
import { TooltipContext } from "../tooltip-context";
import type { TooltipTriggerProps } from "../trigger/tooltip-trigger";
import { TooltipRootInternalProps } from "./tooltip-root.props";
import { useTooltip } from "./use-tooltip";

interface AllTooltipRootProps extends TooltipRootInternalProps, SizeProp {}

type TooltipRootProps = AllTooltipRootProps &
  WithOptionalStrictChildren<
    HTMLAttributes<HTMLDivElement>,
    TooltipContentProps | TooltipTriggerProps
  >;

const TooltipRoot: FC<TooltipRootProps> = (props) => {
  const { side = "bottom", children } = props;
  const tooltip = useTooltip(props);
  const generatedId = useId();
  const parts = Children.toArray(children);
  const content = parts.find(
    (child) =>
      isValidElement<TooltipContentProps>(child) &&
      matchesComponent(child.type, TooltipContent),
  );
  const contentId = isValidElement<TooltipContentProps>(content)
    ? (content.props.id ?? generatedId)
    : undefined;

  return (
    <TooltipContext.Provider value={{ ...tooltip, side, contentId }}>
      {parts.filter((child) => child !== content)}
      {/* Keep the description available before keyboard focus opens the portal. */}
      {!tooltip.open && content}
      <Portal.Root anchorRef={tooltip.triggerRef} open={tooltip.open}>
        <Portal.Content anchored side={side}>
          {content}
        </Portal.Content>
      </Portal.Root>
    </TooltipContext.Provider>
  );
};

TooltipRoot.displayName = "Tooltip.Root";

export type { AllTooltipRootProps, TooltipRootProps };
export { TooltipRoot };
