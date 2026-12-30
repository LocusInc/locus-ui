import type { ReactElement } from "react";
import type { GetPropDefTypes, PropDef, ReactNodePropDef } from "../../props/prop-def";

const ButtonVariants = ["solid", "outlined", "muted", "clear"] as const;

const ButtonRootPropsDefs = {
  /**
   * Sets the variant style of the button ("solid", "outlined", "muted", or "clear").
   */
  variant: {
    type: "enum",
    values: ButtonVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof ButtonVariants)[number]>,

  /** Decorative icon before the label, on the right in RTL layouts. */
  startIcon: {
    type: "reactNode",
  } as ReactNodePropDef<ReactElement>,

  /** Decorative icon after the label, on the left in RTL layouts. */
  endIcon: {
    type: "reactNode",
  } as ReactNodePropDef<ReactElement>,

  /**
   * Enables high contrast mode for better visibility.
   * @default undefined
   */
  highContrast: {
    type: "boolean",
    dataAttr: "high-contrast",
  } satisfies PropDef<boolean>,

  /**
   * Disables the button component.
   * @default undefined
   */
  disabled: {
    type: "boolean",
    dataAttr: "disabled",
  } satisfies PropDef<boolean>,

  /**
   * Disables the button and marks it as busy until loading ends.
   * Styled buttons show a spinner in place of the label.
   */
  loading: {
    type: "boolean",
    dataAttr: "loading",
  } satisfies PropDef<boolean>,

  /**
   * Prevents activation while keeping the button focusable.
   * @default undefined
   */
  readonly: {
    type: "boolean",
    dataAttr: "readonly",
  } satisfies PropDef<boolean>,
} as const;

type ButtonRootInternalProps = GetPropDefTypes<typeof ButtonRootPropsDefs>;

export type { ButtonRootInternalProps };
export { ButtonRootPropsDefs, ButtonVariants };
