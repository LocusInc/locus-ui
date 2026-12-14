"use client";

import clsx from "clsx";
import * as React from "react";
import ReactDOM from "react-dom";
import { OpacityPropDefs } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { ThemeContext } from "../../theme/theme-context";
import { usePortalContext } from "../portal-context";
import {
  PortalBackdropInternalProps,
  PortalBackdropPropsDefs,
} from "./portal-backdrop.props";

interface AllPortalBackdropProps extends PortalBackdropInternalProps {
  /** Overrides backdrop opacity from 0 to 100. Also accepts legacy CSS values such as `"0.5"`. */
  opacity?: number | string;
}

type PortalBackdropProps = AllPortalBackdropProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "color">;

/** A backdrop optionally displayed behind portal content when open. */
const PortalBackdrop = React.forwardRef<HTMLDivElement, PortalBackdropProps>(
  (props, ref) => {
    const context = usePortalContext();
    const theme = React.useContext(ThemeContext);
    const { opacity, ...backdropProps } = props;

    const {
      className,
      dataAttrs,
      style,
      opacity: resolvedOpacity,
      ...rest
    } = getComponentProps(
      {
        ...backdropProps,
        opacity: typeof opacity === "number" ? opacity : undefined,
      },
      PortalBackdropPropsDefs,
      OpacityPropDefs,
    );

    const container = context.open && globalThis?.document?.body;
    if (!container) {
      return null;
    }

    return ReactDOM.createPortal(
      <div
        ref={ref}
        className={clsx("portal-backdrop", className)}
        style={{
          ...(theme && { "--transparency": `${theme.transparency}%` }),
          ...style,
          ...(typeof opacity === "string" && { "--backdrop-opacity": opacity }),
        }}
        onClick={() => context.onOpenChange?.(false)}
        {...dataAttrs}
        {...rest}
      />,
      container,
    );
  },
);
PortalBackdrop.displayName = "Portal.Backdrop";

export { AllPortalBackdropProps, PortalBackdrop, PortalBackdropProps };
