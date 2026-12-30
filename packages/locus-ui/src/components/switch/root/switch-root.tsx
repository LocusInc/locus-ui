"use client";

import clsx from "clsx";
import {
  ComponentPropsWithoutRef,
  forwardRef,
  isValidElement,
  ReactElement,
} from "react";
import {
  AlignProp,
  AlignPropDef,
  BlurPropDefs,
  BlurProps,
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  ShadowPropDefs,
  ShadowProps,
  SizeProp,
  SizePropDef,
} from "../../../props";
import {
  filterChildren,
  matchesComponent,
  WithOptionalStrictChildren,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import {
  SwitchIndicator,
  SwitchIndicatorProps,
} from "../indicator/switch-indicator";
import { SwitchLabel, SwitchLabelProps } from "../label/switch-label";
import { SwitchContext } from "../switch-context";
import { useSwitchInput } from "./use-switch-input";
import {
  SwitchRootInternalProps,
  SwitchRootPropsDefs,
} from "./switch-root.props";

interface AllSwitchRootProps
  extends
    SwitchRootInternalProps,
    AlignProp,
    BlurProps,
    ShadowProps,
    ColorProp,
    MarginProps,
    SizeProp {}

const ALLOWED_CHILDREN = [
  SwitchLabel.displayName!,
  SwitchIndicator.displayName!,
];

type SwitchRootProps = AllSwitchRootProps &
  WithOptionalStrictChildren<
    Omit<
      ComponentPropsWithoutRef<"input">,
      keyof AllSwitchRootProps | "type" | "role" | "readOnly" | "defaultValue"
    >,
    SwitchLabelProps | SwitchIndicatorProps
  >;

const SwitchRoot = forwardRef<HTMLInputElement, SwitchRootProps>(
  (props, ref) => {
    const { children, className: rootClassName, ...rootProps } = props;
    const validChildren = filterChildren(children, ALLOWED_CHILDREN, {
      parentDisplayName: SwitchRoot.displayName,
      allowedTypes: [SwitchLabel, SwitchIndicator],
    });
    const indicator = validChildren.find(
      (child): child is ReactElement<SwitchIndicatorProps> =>
        isValidElement(child) && matchesComponent(child.type, SwitchIndicator),
    );
    const labels = validChildren.filter(
      (child) => isValidElement(child) && matchesComponent(child.type, SwitchLabel),
    );
    const variant = props.variant ?? indicator?.props.variant;
    const size = props.size ?? indicator?.props.size;
    const {
      name,
      value,
      color,
      disabled,
      required,
      readonly,
      style,
      className,
      dataAttrs,
      nativeProps,
    } = getComponentProps(
      { ...rootProps, size, variant },
      SwitchRootPropsDefs,
      AlignPropDef,
      MarginPropDefs,
      SizePropDef,
      BlurPropDefs,
      ShadowPropDefs,
      ColorPropDef,
    );

    const input = useSwitchInput(props, ref);
    const { "data-color": trackColor, "data-blur": blur, ...rootAttrs } = dataAttrs;
    const indicatorAria = indicator && getComponentProps(indicator.props).ariaProps;

    return (
      <SwitchContext.Provider
        value={{
          inputId: input.id,
          checked: input.checked,
          color,
          size,
          variant,
          disabled,
          readonly,
        }}
      >
        <div
          className={clsx("switch-root", rootClassName)}
          {...rootAttrs}
          data-checked={input.checked}
        >
          {labels}
          <span
            className="switch-control"
            data-skeleton={variant ? undefined : "block"}
            data-variant={variant}
          >
            <input
              {...indicatorAria}
              {...nativeProps}
              {...input}
              type="checkbox"
              role="switch"
              name={name}
              value={value}
              disabled={disabled}
              required={required}
              className="switch-input"
              data-variant={variant}
            />
            {variant && (
              <span
                aria-hidden="true"
                data-skeleton="block"
                className={clsx("switch-container", className)}
                data-size={size}
                data-color={trackColor}
                data-blur={blur}
                data-checked={input.checked}
                data-variant={variant}
                style={style}
              >
                {indicator ?? <SwitchIndicator />}
              </span>
            )}
          </span>
        </div>
      </SwitchContext.Provider>
    );
  },
);
SwitchRoot.displayName = "Switch.Root";

export type { AllSwitchRootProps, SwitchRootProps };
export { SwitchRoot };
