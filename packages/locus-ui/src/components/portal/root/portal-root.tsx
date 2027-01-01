"use client";

import {
  FC,
  HTMLAttributes,
  isValidElement,
  useId,
  useMemo,
  useRef,
} from "react";
import {
  filterChildren,
  matchesComponent,
  WithStrictChildren,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { useControllableState } from "../../../utils/use-controllable-state";
import {
  PortalBackdrop,
  PortalBackdropProps,
} from "../backdrop/portal-backdrop";
import { PortalContent, PortalContentProps } from "../content/portal-content";
import { PortalContext } from "../portal-context";
import { useSkeleton } from "../../skeleton/skeleton-context";
import { PortalTrigger, PortalTriggerProps } from "../trigger/portal-trigger";
import {
  PortalRootInternalProps,
  PortalRootPropsDefs,
} from "./portal-root.props";

const ALLOWED_CHILDREN = [
  PortalTrigger.displayName!,
  PortalBackdrop.displayName!,
  PortalContent.displayName!,
];

interface AllPortalRootProps extends PortalRootInternalProps {}

type PortalRootProps = AllPortalRootProps &
  WithStrictChildren<
    HTMLAttributes<HTMLDivElement>,
    PortalTriggerProps | PortalBackdropProps | PortalContentProps
  >;

/** The root component of a portal used to provide context and styling to its children. */
const PortalRoot: FC<PortalRootProps> = (props) => {
  const {
    modal = false,
    defaultOpen = false,
    open: portalOpen,
    onOpenChange,
    anchorRef,
    children,
  } = getComponentProps(props, PortalRootPropsDefs);

  const [open, setOpen] = useControllableState<boolean>({
    value: portalOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  // Portaled content would otherwise escape the loading boundary's inert subtree.
  const loading = useSkeleton() !== null;
  const triggerRef = useRef<HTMLElement | null>(null);

  const validChildren = filterChildren(children, ALLOWED_CHILDREN, {
    parentDisplayName: PortalRoot.displayName,
    allowedTypes: [PortalTrigger, PortalBackdrop, PortalContent],
  });

  const generatedId = useId();
  const content = validChildren.find(
    (child) =>
      isValidElement(child) && matchesComponent(child.type, PortalContent),
  );
  const contentId = isValidElement<PortalContentProps>(content)
    ? (content.props.id ?? generatedId)
    : generatedId;

  const value = useMemo(
    () => ({
      modal,
      contentId,
      open: open && !loading,
      onOpenChange: setOpen,
      triggerRef,
      anchorRef,
    }),
    [modal, contentId, open, loading, setOpen, anchorRef],
  );

  return (
    <PortalContext.Provider value={value}>
      {/* Mount the backdrop before its content, even when declared last. */}
      {validChildren.filter((child) => child !== content)}
      {content}
    </PortalContext.Provider>
  );
};

PortalRoot.displayName = "Portal.Root";

export type { AllPortalRootProps, PortalRootProps };
export { PortalRoot };
