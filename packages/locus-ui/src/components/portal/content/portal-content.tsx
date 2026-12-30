"use client";

import clsx from "clsx";
import {
  CSSProperties,
  forwardRef,
  HTMLAttributes,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
} from "react";
import ReactDOM from "react-dom";
import { AlignProp, AlignPropDef } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { ThemeContext } from "../../theme/theme-context";
import { usePortalContainer } from "../utils/use-portal-container";
import { registerPortal } from "../utils/portal-layers";
import { usePortalContext } from "../portal-context";
import {
  AnchorAlign,
  AnchorSide,
  useAnchorPosition,
} from "../utils/use-anchor-position";
import {
  PortalContentInternalProps,
  PortalContentPropsDefs,
} from "./portal-content.props";

interface AllPortalContentProps extends PortalContentInternalProps, AlignProp {}

type PortalContentProps = AllPortalContentProps &
  HTMLAttributes<HTMLDivElement>;

/** The content displayed within a portal. */
const PortalContent = forwardRef<HTMLDivElement, PortalContentProps>(
  (props, ref) => {
    const portalContext = usePortalContext();
    const themeContext = useContext(ThemeContext);
    const contentRef = useRef<HTMLDivElement>(null);

    const {
      initialFocusRef,
      side = "bottom",
      align = "center",
      sideOffset = "0",
      alignOffset = "0",
      anchored = false,
      children,
      className,
      dataAttrs,
      style,
      ...rest
    } = getComponentProps(props, PortalContentPropsDefs, AlignPropDef);

    // Determine anchor element (custom anchorRef or triggerRef)
    const anchorRef = portalContext.anchorRef ?? portalContext.triggerRef;

    // Calculate anchor position when anchored mode is enabled
    const anchorPosition = useAnchorPosition({
      anchorRef,
      contentRef,
      side: side as AnchorSide,
      align: align as AnchorAlign,
      sideOffset: parseInt(sideOffset, 10) || 0,
      alignOffset: parseInt(alignOffset, 10) || 0,
      enabled: anchored && portalContext.open,
    });

    // Compose refs
    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        contentRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    const { open, modal, triggerRef, contentId, onOpenChange } = portalContext;
    const container = usePortalContainer(open, !modal && !rest.role);

    // Keep the layer in place when a controlled parent supplies a new callback.
    const dismissRef = useRef(onOpenChange);

    useLayoutEffect(() => {
      dismissRef.current = onOpenChange;
    }, [onOpenChange]);

    useLayoutEffect(() => {
      if (!container || !contentRef.current) {
        return;
      }

      return registerPortal({
        content: contentRef.current,
        modal,
        initialFocus: initialFocusRef?.current,
        trigger: triggerRef.current,
        anchor: anchorRef.current,
        dismiss: () => dismissRef.current?.(false),
      });
    }, [container, modal, initialFocusRef, triggerRef, anchorRef]);

    if (!container) {
      return null;
    }

    // Build style for anchored positioning
    const combinedStyle: CSSProperties = {
      colorScheme: themeContext?.resolvedAppearance,
      ...themeContext?.colorStyle,
      ...style,
      ...(anchored && anchorPosition
        ? {
            position: "absolute",
            top: anchorPosition.top,
            left: anchorPosition.left,
          }
        : {}),
    };

    const portalContent = (
      <div
        ref={setRefs}
        className={clsx("portal", className)}
        data-appearance={themeContext?.resolvedAppearance}
        data-roundness={themeContext?.roundness ?? "theme"}
        data-spacing={themeContext?.spacing ?? "theme"}
        data-theme-radius={themeContext?.radius}
        data-theme-roundness={themeContext?.roundness}
        data-theme-spacing={themeContext?.spacing}
        style={combinedStyle}
        {...rest}
        id={contentId}
        role={modal ? "dialog" : rest.role}
        aria-modal={modal ? true : rest["aria-modal"]}
        tabIndex={modal ? -1 : rest.tabIndex}
        {...dataAttrs}
      >
        <div className="portal-content">{children}</div>
      </div>
    );

    // Wrap with ThemeContext if available to pass theme through
    const content = themeContext ? (
      <ThemeContext.Provider value={themeContext}>
        {portalContent}
      </ThemeContext.Provider>
    ) : (
      portalContent
    );

    return ReactDOM.createPortal(content, container);
  },
);
PortalContent.displayName = "Portal.Content";

export type { AllPortalContentProps, PortalContentProps };
export { PortalContent };
