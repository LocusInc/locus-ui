"use client";

import {
  Children,
  FC,
  isValidElement,
  HTMLAttributes,
  ReactElement,
} from "react";
import { MarginPropDefs, MarginProps } from "../../../props";
import {
  filterChildren,
  matchesComponent,
  WithStrictChildren,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { MenuProvider } from "../menu-provider";
import {
  DropdownContent,
  DropdownContentProps,
} from "../content/dropdown-content";
import {
  DropdownTrigger,
  DropdownTriggerProps,
} from "../trigger/dropdown-trigger";
import {
  DropdownRootInternalProps,
  DropdownRootPropsDefs,
} from "./dropdown-root.props";

/**
 * Props shared by Dropdown.Root, including controlled state and inherited
 * styling options.
 */
interface AllDropdownRootProps extends DropdownRootInternalProps, MarginProps {}

const ALLOWED_CHILDREN = [
  DropdownTrigger.displayName!,
  DropdownContent.displayName!,
];

/**
 * Props for Dropdown.Root. A root should contain a Dropdown.Trigger and
 * Dropdown.Content as direct children.
 */
type DropdownRootProps = AllDropdownRootProps &
  WithStrictChildren<
    HTMLAttributes<HTMLDivElement>,
    DropdownTriggerProps | DropdownContentProps
  >;

/**
 * Provides state, styling inheritance, focus, and close bubbling for
 * a dropdown tree.
 */
const DropdownRoot: FC<DropdownRootProps> = (props) => {
  const {
    variant,
    size,
    open: openProp,
    defaultOpen,
    onOpenChange,
  } = getComponentProps(props, DropdownRootPropsDefs, MarginPropDefs);

  const validChildren = filterChildren(props.children, ALLOWED_CHILDREN, {
    parentDisplayName: DropdownRoot.displayName,
    allowedTypes: [DropdownTrigger, DropdownContent],
  }) as ReactElement[];

  const trigger = validChildren.find((child) =>
    matchesComponent(child.type, DropdownTrigger),
  )?.props as DropdownTriggerProps | undefined;
  const content = validChildren.find((child) =>
    matchesComponent(child.type, DropdownContent),
  )?.props as DropdownContentProps | undefined;
  const child = trigger?.asChild
    ? Children.toArray(trigger.children).find(
        isValidElement<HTMLAttributes<HTMLElement>>,
      )
    : undefined;

  return (
    <MenuProvider
      variant={variant}
      size={size}
      open={openProp}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      mode={content?.mode}
      triggerId={trigger?.id ?? child?.props.id}
      contentId={content?.id}
    >
      {validChildren}
    </MenuProvider>
  );
};
DropdownRoot.displayName = "Dropdown.Root";

export type { AllDropdownRootProps, DropdownRootProps };
export { DropdownRoot };
