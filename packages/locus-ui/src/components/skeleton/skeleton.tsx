"use client";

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
import { SkeletonContext } from "./skeleton-context";
import { SkeletonInternalProps, SkeletonPropsDefs } from "./skeleton.props";

interface SkeletonExternalProps
  extends MarginProps, PaddingProps, SpacingProp {}

type SkeletonProps = SkeletonInternalProps &
  SkeletonExternalProps &
  React.HTMLAttributes<HTMLDivElement>;

// React 18 forwards inert as a string attribute. React 19 expects a boolean.
const inert = (React.version.startsWith("18.") ? "" : true) as boolean;

/** Preserve the layout of loading content without exposing its controls. */
const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (props, ref) => {
    const { loading, composite, className, style, dataAttrs, nativeProps } =
      getComponentProps(
        props,
        SkeletonPropsDefs,
        MarginPropDefs,
        PaddingPropDefs,
        SpacingPropDef,
      );

    if (loading === false) {
      return props.children;
    }

    return (
      <SkeletonContext.Provider value={composite ? "composite" : "block"}>
        <div
          {...nativeProps}
          {...dataAttrs}
          inert={inert}
          ref={ref}
          aria-hidden="true"
          data-loading="true"
          className={clsx("skeleton", className)}
          style={style}
        />
      </SkeletonContext.Provider>
    );
  },
);

Skeleton.displayName = "Skeleton";

export { Skeleton };
