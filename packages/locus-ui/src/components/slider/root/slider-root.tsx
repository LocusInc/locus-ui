"use client";

import clsx from "clsx";
import {
  cloneElement,
  ComponentPropsWithoutRef,
  CSSProperties,
  forwardRef,
  isValidElement,
  ReactElement,
  useId,
} from "react";
import {
  BlurPropDefs,
  BlurProps,
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  RadiusPropDefs,
  RadiusProps,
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
import { useControllableState } from "../../../utils/use-controllable-state";
import {
  SliderIndicator,
  SliderIndicatorProps,
} from "../indicator/slider-indicator";
import { SliderLabel, SliderLabelProps } from "../label/slider-label";
import { SliderLabelPropDefs } from "../label/slider-label.props";
import {
  SliderRootInternalProps,
  SliderRootPropsDefs,
} from "./slider-root.props";

interface AllSliderRootProps
  extends
    SliderRootInternalProps,
    BlurProps,
    ColorProp,
    MarginProps,
    RadiusProps,
    ShadowProps,
    SizeProp {}

/**
 * A native range input with a themed track, fill, and thumb.
 */
type SliderRootProps = AllSliderRootProps &
  WithOptionalStrictChildren<
    Omit<ComponentPropsWithoutRef<"input">, keyof AllSliderRootProps | "type" | "readOnly">,
    SliderIndicatorProps | SliderLabelProps
  >;

const ALLOWED_CHILDREN = [SliderIndicator.displayName!, SliderLabel.displayName!];

const SliderRoot = forwardRef<HTMLInputElement, SliderRootProps>(
  (props, ref) => {
    const { children, size: trackSize, ...rootProps } = props;
    const validChildren = filterChildren(children, ALLOWED_CHILDREN, {
      parentDisplayName: SliderRoot.displayName,
      allowedTypes: [SliderIndicator, SliderLabel],
    });
    const label = validChildren.find(
      (child): child is ReactElement<SliderLabelProps> =>
        isValidElement(child) && matchesComponent(child.type, SliderLabel),
    );
    const indicator = validChildren.find(
      (child): child is ReactElement<SliderIndicatorProps> =>
        isValidElement(child) && matchesComponent(child.type, SliderIndicator),
    ) ?? <SliderIndicator />;

    const generatedId = useId();
    const inputId = props.id ?? (label ? generatedId : undefined);

    // The native thumb and the visible indicator need the same travel distance.
    const size = indicator.props.size ?? trackSize;

    const {
      variant,
      value,
      defaultValue,
      onValueChange,
      min = 0,
      max = 100,
      step = 1,
      disabled,
      readonly,
      style,
      className,
      dataAttrs,
      nativeProps: { dir, onChange, ...inputProps },
    } = getComponentProps(
      { ...rootProps, size },
      SliderRootPropsDefs,
      MarginPropDefs,
      RadiusPropDefs,
      SizePropDef,
      BlurPropDefs,
      ShadowPropDefs,
      ColorPropDef,
    );

    const [current, setCurrent] = useControllableState({
      value,
      defaultValue: defaultValue ?? min,
      onChange: onValueChange,
    });

    // Keep the fill aligned with the native thumb even for off-step values.
    const interval = step > 0 ? step : 1;
    const span = Math.max(0, max - min);
    const steps = Math.min(
      Math.round((current - min) / interval),
      Math.floor(span / interval + 1e-10),
    );
    const position = span ? Math.min(1, Math.max(0, steps * interval / span)) : 0;

    return (
      <div
        className={clsx("slider-root", className)}
        style={{ ...style, "--slider-position": position } as CSSProperties}
        dir={dir}
        data-label-position={label && (label.props.position ?? SliderLabelPropDefs.position.default)}
        {...dataAttrs}
      >
        {label && cloneElement(label, { htmlFor: inputId })}

        <div className="slider-track" data-size={trackSize} aria-hidden="true">
          <div className="slider-fill" />
        </div>

        {cloneElement(indicator, {
          size,
          variant: indicator.props.variant ?? variant,
        })}

        <input
          {...inputProps}
          ref={ref}
          id={inputId}
          type="range"
          className="slider-input"
          min={min}
          max={Math.max(min, max)}
          step={interval}
          value={current}
          disabled={disabled}
          aria-readonly={readonly}
          onChange={(event) => {
            if (!readonly) {
              setCurrent(event.currentTarget.valueAsNumber);
              onChange?.(event);
            }
          }}
        />
      </div>
    );
  },
);
SliderRoot.displayName = "Slider.Root";

export { AllSliderRootProps, SliderRoot, SliderRootProps };
