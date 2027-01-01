import clsx from "clsx";
import * as React from "react";
import {
  MarginPropDefs,
  MarginProps,
  PaddingPropDefs,
  PaddingProps,
  SpacingProp,
  SpacingPropDef,
} from "../../props";
import { getComponentProps } from "../../utils/get-component-props";
import { GridElement, GridInternalProps, GridPropsDefs } from "./grid.props";

interface GridExternalProps extends MarginProps, PaddingProps, SpacingProp {}

type GridProps<T extends GridElement = "div"> = Omit<GridInternalProps, "as"> &
  GridExternalProps & { as?: T } & Omit<
    React.ComponentPropsWithoutRef<T>,
    keyof GridInternalProps | keyof GridExternalProps
  >;

type GridComponent = <T extends GridElement = "div">(
  props: GridProps<T> & { ref?: React.ComponentPropsWithRef<T>["ref"] },
) => React.ReactElement | null;

/** A grid layout container with native HTML semantics. */
const GridComponent = React.forwardRef<HTMLElement, GridProps<GridElement>>(
  (props, ref) => {
    const { as, className, dataAttrs, nativeProps, style } = getComponentProps(
      props,
      GridPropsDefs,
      MarginPropDefs,
      PaddingPropDefs,
      SpacingPropDef,
    );

    return React.createElement(as ?? "div", {
      ...nativeProps,
      ...dataAttrs,
      ref,
      className: clsx("grid", className),
      style,
    });
  },
);

GridComponent.displayName = "Grid";

export const Grid = GridComponent as GridComponent;
