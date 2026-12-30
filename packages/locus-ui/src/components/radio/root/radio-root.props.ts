import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";

const RadioVariants = ["solid", "outlined", "muted"] as const;

const RadioRootPropsDefs = {
  /**
   * Sets the variant style of the radio ("solid", "outlined", or "muted").
   *
   * Omit the variant to keep the native radio appearance.
   */
  variant: {
    type: "enum",
    values: RadioVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof RadioVariants)[number]>,

  /** Increase contrast for the solid variant. */
  highContrast: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /** Fires when this radio becomes selected. */
  onCheckedChange: {
    type: "function",
  } as FunctionPropDef<(checked: boolean) => void>,
} as const;

type RadioRootInternalProps = GetPropDefTypes<typeof RadioRootPropsDefs>;

export type { RadioRootInternalProps };
export { RadioRootPropsDefs, RadioVariants };
