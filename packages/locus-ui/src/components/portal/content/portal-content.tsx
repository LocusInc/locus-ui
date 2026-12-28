"use client";

import clsx from "clsx";
import {
  CSSProperties,
  forwardRef,
  HTMLAttributes,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import ReactDOM from "react-dom";
import { AlignProp, AlignPropDef } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { ThemeContext } from "../../theme/theme-context";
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
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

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
    // Keep the layer in place when a controlled parent supplies a new callback.
    const dismissRef = useRef(onOpenChange);

    useLayoutEffect(() => {
      dismissRef.current = onOpenChange;
    }, [onOpenChange]);

    useLayoutEffect(() => {
      if (!open || !mounted || !contentRef.current) {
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
    }, [open, mounted, modal, initialFocusRef, triggerRef, anchorRef]);

    const container =
      portalContext.open && mounted && globalThis?.document?.body;

    if (!container) {
      return null;
    }

    // Build style for anchored positioning
    const combinedStyle: CSSProperties = {
      colorScheme:
        themeContext?.appearance === "inherit"
          ? "light"
          : themeContext?.appearance,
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
        data-appearance={themeContext?.appearance}
        data-radius={themeContext?.radius}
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

export { AllPortalContentProps, PortalContent, PortalContentProps };
