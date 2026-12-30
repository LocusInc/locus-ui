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
import { useSliderInput } from "./use-slider-input";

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
    Omit<
      ComponentPropsWithoutRef<"input">,
      keyof AllSliderRootProps | "type" | "readOnly"
    >,
    SliderIndicatorProps | SliderLabelProps
  >;

const ALLOWED_CHILDREN = [
  SliderIndicator.displayName!,
  SliderLabel.displayName!,
];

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
      style,
      className,
      dataAttrs,
      nativeProps: { dir, ...inputProps },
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

    const { position, input } = useSliderInput(props, ref);

    return (
      <div
        className={clsx("slider-root", className)}
        style={{ ...style, "--slider-position": position } as CSSProperties}
        dir={dir}
        data-label-position={
          label &&
          (label.props.position ?? SliderLabelPropDefs.position.default)
        }
        {...dataAttrs}
      >
        {label && cloneElement(label, { htmlFor: inputId })}

        <div
          className="slider-track"
          data-skeleton={variant ? "block" : undefined}
          data-size={trackSize}
          aria-hidden="true"
        >
          <div className="slider-fill" />
        </div>

        {cloneElement(indicator, {
          size,
          variant: variant && (indicator.props.variant ?? variant),
        })}

        <input
          {...inputProps}
          {...input}
          id={inputId}
          type="range"
          data-skeleton={variant ? "layout" : undefined}
          className="slider-input"
        />
      </div>
    );
  },
);
SliderRoot.displayName = "Slider.Root";

export type { AllSliderRootProps, SliderRootProps };
export { SliderRoot };
