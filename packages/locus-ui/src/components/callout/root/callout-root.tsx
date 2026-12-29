"use client";

import clsx from "clsx";
import { Children, ComponentPropsWithoutRef, forwardRef, isValidElement, ReactNode } from "react";
import {
  BlurPropDefs,
  BlurProps,
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  PaddingPropDefs,
  PaddingProps,
  RadiusPropDefs,
  RadiusProps,
} from "../../../props";
import { matchesComponent } from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { useControllableState } from "../../../utils/use-controllable-state";
import { CalloutAction } from "../action/callout-action";
import { CalloutContext } from "../callout-context";
import { CalloutDescription } from "../description/callout-description";
import { CalloutDismiss } from "../dismiss/callout-dismiss";
import { CalloutTitle } from "../title/callout-title";
import { CalloutRootInternalProps, CalloutRootPropDefs } from "./callout-root.props";

type CalloutRootProps = CalloutRootInternalProps &
  BlurProps & ColorProp & MarginProps & PaddingProps & RadiusProps &
  Omit<ComponentPropsWithoutRef<"div">, "color" | "role" | "aria-live">;

function hasMessage(child: ReactNode): boolean {
  if (typeof child === "string") {
    return child.trim().length > 0;
  }
  if (isValidElement<{ children?: ReactNode }>(child) &&
    (matchesComponent(child.type, CalloutTitle) || matchesComponent(child.type, CalloutDescription))) {
    return Children.toArray(child.props.children).some(hasMessage);
  }
  return child != null && typeof child !== "boolean";
}

const CalloutRoot = forwardRef<HTMLDivElement, CalloutRootProps>((props, ref) => {
  const color = props.color ?? (props.severity === "error" ? "danger" : props.severity ?? "primary");
  const {
    variant,
    announcement,
    icon,
    open,
    defaultOpen = CalloutRootPropDefs.defaultOpen.default,
    onOpenChange,
    className,
    dataAttrs,
    nativeProps,
    style,
  } = getComponentProps(
    { ...props, color },
    CalloutRootPropDefs,
    ColorPropDef,
    BlurPropDefs,
    MarginPropDefs,
    PaddingPropDefs,
    RadiusPropDefs,
  );
  const [visible, setVisible] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  // Keep controls outside the live region so only the message is announced.
  const message: ReactNode[] = [];
  const actions: ReactNode[] = [];
  let dismiss: ReactNode;
  for (const child of Children.toArray(nativeProps.children)) {
    if (isValidElement(child) && matchesComponent(child.type, CalloutDismiss)) {
      dismiss = child;
    } else if (isValidElement(child) && matchesComponent(child.type, CalloutAction)) {
      actions.push(child);
    } else if (hasMessage(child)) {
      message.push(child);
    }
  }

  const show = visible && message.length > 0;
  const role = announcement === "urgent" ? "alert" : announcement === "polite" ? "status" : undefined;
  if (!show && !role) {
    return null;
  }

  return (
    <CalloutContext.Provider value={{ variant, dismiss: () => setVisible(false) }}>
      <div
        {...nativeProps}
        {...dataAttrs}
        ref={ref}
        className={show ? clsx("callout-root", className) : "callout-empty"}
        style={show ? style : undefined}
        data-radius={variant ? dataAttrs["data-radius"] : undefined}
      >
        <div className="callout-message" role={role} aria-atomic={role ? true : undefined}>
          {show && (
            <>
              {icon != null && <span className="callout-icon" aria-hidden="true">{icon}</span>}
              <div className="callout-body">{message}</div>
            </>
          )}
        </div>
        {show && dismiss}
        {show && actions.length > 0 && <div className="callout-actions">{actions}</div>}
      </div>
    </CalloutContext.Provider>
  );
});
CalloutRoot.displayName = "Callout.Root";

export { CalloutRoot };
export type { CalloutRootProps };
