"use client";

import clsx from "clsx";
import React from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  PaddingPropDefs,
  PaddingProps,
  SizeProp,
  SizePropDef,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { useSkeleton } from "../skeleton/skeleton-context";
import { TextElement, TextInternalProps, TextPropsDefs } from "./text.props";

interface TextExternalProps
  extends MarginProps, PaddingProps, ColorProp, SizeProp {}

export type TextProps<T extends TextElement = "p"> = Omit<
  TextInternalProps,
  "as"
> &
  TextExternalProps & { as?: T } & Omit<
    React.ComponentPropsWithoutRef<T>,
    keyof TextInternalProps | keyof TextExternalProps
  >;

type TextComponent = <T extends TextElement = "p">(
  props: TextProps<T> & { ref?: React.ComponentPropsWithRef<T>["ref"] },
) => React.ReactElement | null;

/**
 * A component for displaying text with customizable styling and layout.
 */
const TextComponent = React.forwardRef<HTMLElement, TextProps<TextElement>>(
  (props, ref) => {
    const {
      as,
      size,
      weight,
      color,
      disabled,
      className,
      dataAttrs,
      children,
      ...rest
    } = getComponentProps(
      props,
      TextPropsDefs,
      MarginPropDefs,
      PaddingPropDefs,
      ColorPropDef,
      SizePropDef,
    );

    const Component = as || "p";
    const composite = useSkeleton() === "composite";

    return React.createElement(
      Component,
      { ref, className: clsx("text", className), ...dataAttrs, ...rest },
      composite ? <span data-skeleton="text">{children}</span> : children,
    );
  },
);

TextComponent.displayName = "Text";

export const Text = TextComponent as TextComponent;
