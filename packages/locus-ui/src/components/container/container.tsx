import clsx from "clsx";
import * as React from "react";
import { getComponentProps } from "../../utils/get-component-props";
import {
  ContainerElement,
  ContainerInternalProps,
  ContainerPropsDefs,
} from "./container.props";

export type ContainerProps<T extends ContainerElement = "div"> = Omit<
  ContainerInternalProps,
  "as"
> & { as?: T } & Omit<
  React.ComponentPropsWithoutRef<T>,
  keyof ContainerInternalProps
>;

type ContainerComponent = <T extends ContainerElement = "div">(
  props: ContainerProps<T> & { ref?: React.ComponentPropsWithRef<T>["ref"] },
) => React.ReactElement | null;

/** A content boundary with optional width, centering, and responsive gutters. */
const ContainerComponent = React.forwardRef<
  HTMLElement,
  ContainerProps<ContainerElement>
>((props, ref) => {
  const { as, maxWidth, className, dataAttrs, nativeProps, style } =
    getComponentProps(props, ContainerPropsDefs);

  return React.createElement(as ?? "div", {
    ...nativeProps,
    ...dataAttrs,
    ref,
    className: clsx("lcs-container", className),
    style: { maxWidth, ...style },
  });
});

ContainerComponent.displayName = "Container";

export const Container = ContainerComponent as ContainerComponent;
