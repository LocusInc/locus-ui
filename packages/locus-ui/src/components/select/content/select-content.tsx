"use client";

import clsx from "clsx";
import * as React from "react";
import {
  ColorPropDef,
  BlurPropDefs,
  ShadowPropDefs,
  BlurProps,
  ShadowProps,
  OpacityPropDefs,
  RadiusProps,
  SizePropDef,
  SpacingProp,
} from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { Portal } from "../../portal/portal";
import { useSelectContext } from "../select-context";
import { SelectViewport } from "../viewport/select-viewport";
import { SelectContentInternalProps } from "./select-content.props";

interface AllSelectContentProps
  extends SelectContentInternalProps, BlurProps, ShadowProps, RadiusProps, SpacingProp {}

type SelectContentProps = AllSelectContentProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
    children?: React.ReactNode;
  };

const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>(
  (props, forwardedRef) => {
    const context = useSelectContext();
    const {
      className,
      nativeProps: {
        children,
        position,
        side = "bottom",
        offset,
        align = "center",
        ...rest
      },
      dataAttrs,
      style,
    } = getComponentProps(
      {
        ...props,
        color: context.color,
        blur: props.blur ?? context.blur,
        shadow: props.shadow ?? context.shadow,
        opacity: context.opacity,
        size: context.variant ? context.size : undefined,
      },
      ColorPropDef,
      BlurPropDefs,
      ShadowPropDefs,
      OpacityPropDefs,
      SizePropDef,
    );

    const { keyboard, triggerRef, rootRef, inside, variant, ariaProps } = context;
    const anchorRef = inside ? rootRef : triggerRef;

    if (!keyboard.open) {
      return null;
    }

    const handleOpenChange = (open: boolean) => {
      if (!open) {
        keyboard.close();
      }
    };

    const handleMouseDown: React.MouseEventHandler<HTMLDivElement> = (event) => {
      rest.onMouseDown?.(event);
      // Keep focus on the trigger while clicking options.
      event.preventDefault();
    };

    return (
      <Portal.Root open onOpenChange={handleOpenChange} anchorRef={anchorRef}>
        <Portal.Content anchored side={side} align={align} sideOffset={offset}>
          <div
            aria-label={ariaProps["aria-label"]}
            aria-labelledby={ariaProps["aria-labelledby"]}
            {...rest}
            {...dataAttrs}
            ref={forwardedRef}
            id={context.listId}
            role="listbox"
            data-state="open"
            data-side={side}
            data-align={align}
            data-trigger-variant={variant}
            className={clsx("select-content", className)}
            style={{
              width: variant ? anchorRef.current?.getBoundingClientRect().width : undefined,
              ...style,
            }}
            onMouseDown={handleMouseDown}
          >
            <SelectViewport>{children}</SelectViewport>
          </div>
        </Portal.Content>
      </Portal.Root>
    );
  },
);
SelectContent.displayName = "Select.Content";

export type { AllSelectContentProps, SelectContentProps };
export { SelectContent };
