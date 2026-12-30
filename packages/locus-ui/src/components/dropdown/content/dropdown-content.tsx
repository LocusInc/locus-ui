"use client";

import clsx from "clsx";
import {
  forwardRef,
  HTMLAttributes,
  ReactNode,
  useCallback,
  useRef,
  useEffect,
} from "react";
import {
  ColorProp,
  ColorPropDef,
  BlurPropDefs,
  ShadowPropDefs,
  OpacityPropDefs,
  BlurProps,
  ShadowProps,
  OpacityProps,
  PaddingPropDefs,
  PaddingProps,
  SizePropDef,
} from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { focusContent } from "../utils/dropdown-focus";
import { useDropdownKeyboard } from "../utils/use-dropdown-keyboard";
import { Portal } from "../../portal/portal";
import { DropdownVariant, useDropdownContext } from "../dropdown-context";
import {
  DropdownContentInternalProps,
  DropdownContentPropsDefs,
} from "./dropdown-content.props";

/**
 * Props shared by Dropdown.Content, including positioning, menu mode, variant,
 * and padding options.
 */
interface AllDropdownContentProps
  extends
    DropdownContentInternalProps,
    ColorProp,
    BlurProps,
    ShadowProps,
    OpacityProps,
    PaddingProps {}

/**
 * Props for the portal-backed dropdown content container.
 */
type DropdownContentProps = AllDropdownContentProps &
  Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    children?: ReactNode;
  };

/**
 * Renders dropdown content in a portal, anchored to the trigger. In menu mode it
 * manages item focus and keyboard navigation.
 */
const DropdownContent = forwardRef<HTMLDivElement, DropdownContentProps>(
  (props, forwardedRef) => {
    const context = useDropdownContext();
    const resolvedVariant = props.variant ?? context.variant;
    const {
      mode = "menu",
      side,
      align = "start",
      sideOffset = "4",
      alignOffset = "0",
      className,
      dataAttrs,
      style,
      nativeProps: { children, onKeyDown, ...rest },
    } = getComponentProps(
      {
        ...props,
        size: resolvedVariant && props.mode !== "custom" ? context.size : undefined,
      },
      DropdownContentPropsDefs,
      ColorPropDef,
      BlurPropDefs,
      ShadowPropDefs,
      OpacityPropDefs,
      PaddingPropDefs,
      SizePropDef,
    );
    const direction =
      rest.dir ??
      context.triggerRef.current?.closest("[dir]")?.getAttribute("dir") ??
      undefined;
    const contentSide =
      side ??
      (context.parentDropdown
        ? direction === "rtl"
          ? "left"
          : "right"
        : "bottom");

    const { contentRef, initialFocus } = context;
    const lastContent = useRef<HTMLDivElement | null>(null);
    const handleKeyDown = useDropdownKeyboard(onKeyDown);

    useEffect(() => {
      if (!context.open) {
        lastContent.current = null;
      }
    }, [context.open]);

    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        contentRef.current = node;
        if (node && lastContent.current !== node) {
          lastContent.current = node;
          focusContent(node, mode, initialFocus.current);
        }

        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [contentRef, forwardedRef, initialFocus, mode],
    );

    if (!context.open) {
      return null;
    }

    return (
      <Portal.Root open anchorRef={context.triggerRef}>
        <Portal.Content
          anchored
          side={contentSide}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
        >
          <div
            {...dataAttrs}
            {...rest}
            ref={setRefs}
            dir={direction}
            id={context.contentId}
            tabIndex={rest.tabIndex ?? -1}
            aria-labelledby={
              rest["aria-labelledby"] ??
              (mode === "menu" && !rest["aria-label"]
                ? context.triggerId
                : undefined)
            }
            role={mode === "menu" ? "menu" : rest.role}
            data-dropdown-tree={context.treeId}
            data-mode={mode}
            data-variant={resolvedVariant}
            data-state="open"
            data-side={contentSide}
            data-align={align}
            className={clsx("dropdown-content", className)}
            style={style}
            onKeyDown={handleKeyDown}
          >
            {children}
          </div>
        </Portal.Content>
      </Portal.Root>
    );
  },
);
DropdownContent.displayName = "Dropdown.Content";

export type {
  AllDropdownContentProps,
  DropdownContentProps,
  DropdownVariant as DropdownContentVariant,
};
export { DropdownContent };
