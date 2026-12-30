import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";

const DialogVariants = ["solid", "outlined", "muted"] as const;

const DialogContentPropDefs = {
  /**
   * Sets the variant style of the dialog ("solid", "outlined", or "muted").
   * Omit for native dialog styles.
   */
  variant: {
    type: "enum",
    values: DialogVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof DialogVariants)[number]>,

  /** Allow Escape to request dismissal. */
  closeOnEscape: { type: "boolean", default: true } satisfies PropDef<boolean>,

  /** Allow a click outside the dialog to request dismissal. */
  closeOnBackdrop: {
    type: "boolean",
    default: true,
  } satisfies PropDef<boolean>,

  /** Return a focusable element inside the dialog when it opens. */
  initialFocus: {
    type: "function",
  } as FunctionPropDef<() => HTMLElement | null>,

  /** Return a fallback focus target if the opener is gone. */
  fallbackFocus: {
    type: "function",
  } as FunctionPropDef<() => HTMLElement | null>,
} as const;

type DialogContentInternalProps = GetPropDefTypes<typeof DialogContentPropDefs>;

export { DialogContentPropDefs, DialogVariants };
export type { DialogContentInternalProps };
