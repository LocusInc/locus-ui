"use client";

import {
  Children,
  FC,
  isValidElement,
  HTMLAttributes,
  ReactElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { MarginPropDefs, MarginProps } from "../../../props";
import {
  filterChildren,
  matchesComponent,
  WithStrictChildren,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { useControllableState } from "../../../utils/use-controllable-state";
import {
  DropdownContent,
  DropdownContentProps,
} from "../content/dropdown-content";
import {
  DropdownContext,
  useOptionalDropdownContext,
} from "../dropdown-context";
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
    open: openProp,
    defaultOpen,
    onOpenChange,
  } = getComponentProps(props, DropdownRootPropsDefs, MarginPropDefs);

  const parentDropdown = useOptionalDropdownContext();
  const generatedTreeId = useId();
  const treeId = parentDropdown?.treeId ?? generatedTreeId;
  const inheritedVariant = variant ?? parentDropdown?.variant;

  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen ?? false,
    onChange: onOpenChange,
  });

  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const initialFocus = useRef<"first" | "last">("first");
  const [activeId, setActiveId] = useState<string | null>(null);

  const close = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  function closeTree(restoreFocus = true) {
    close();
    if (parentDropdown) {
      parentDropdown.closeTree(restoreFocus);
    } else if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  useEffect(() => {
    if (!open) {
      initialFocus.current = "first";
      setActiveId(null);
      return;
    }

    function handleOutside(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Element &&
        !target.closest(`[data-dropdown-tree="${treeId}"]`)
      ) {
        close();
      }
    }

    document.addEventListener("pointerdown", handleOutside, true);
    return () =>
      document.removeEventListener("pointerdown", handleOutside, true);
  }, [open, close, treeId]);

  const parentContent = parentDropdown?.contentRef;
  useEffect(() => {
    const menu = parentContent?.current;
    if (!open || !menu) {
      return;
    }

    function handleParentFocus(event: FocusEvent) {
      if (!triggerRef.current?.contains(event.target as Node)) {
        close();
      }
    }

    menu.addEventListener("focusin", handleParentFocus);
    return () => menu.removeEventListener("focusin", handleParentFocus);
  }, [open, parentContent, close]);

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

  const contextValue = {
    treeId,
    variant: inheritedVariant,
    open,
    onOpenChange: setOpen,
    close,
    closeTree,
    parentDropdown,
    triggerRef,
    contentRef,
    mode: content?.mode ?? "menu",
    triggerId: trigger?.id ?? child?.props.id ?? `${generatedTreeId}-trigger`,
    contentId: content?.id ?? `${generatedTreeId}-content`,
    initialFocus,
    activeId,
    setActiveId,
  };

  return (
    <DropdownContext.Provider value={contextValue}>
      {validChildren}
    </DropdownContext.Provider>
  );
};
DropdownRoot.displayName = "Dropdown.Root";

export { AllDropdownRootProps, DropdownRoot, DropdownRootProps };
