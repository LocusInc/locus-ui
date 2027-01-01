"use client";

import clsx from "clsx";
import { forwardRef } from "react";
import { Button } from "../button";
import type { ButtonRootProps } from "../button/button";
import type { IconButtonInternalProps } from "./icon-button.props";

type IconButtonProps = Omit<
  ButtonRootProps,
  "children" | "startIcon" | "endIcon" | "aria-label" | "aria-labelledby"
> &
  IconButtonInternalProps &
  Required<Pick<IconButtonInternalProps, "children">> &
  (
    | Required<Pick<IconButtonInternalProps, "label">>
    | Required<Pick<IconButtonInternalProps, "labelledBy">>
  );

/** A button with a single decorative icon and an explicit accessible name. */
const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ children, className, label, labelledBy, ...props }, ref) => (
    <Button
      {...props}
      ref={ref}
      className={clsx("icon-button", className)}
      aria-label={label}
      aria-labelledby={labelledBy}
    >
      <span className="icon-button-icon" aria-hidden="true">
        {children}
      </span>
    </Button>
  ),
);

IconButton.displayName = "IconButton";

export { IconButton };
export type { IconButtonProps };
