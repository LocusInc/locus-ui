import type { GetPropDefTypes, PropDef } from "../../props/prop-def";

const SpinnerVariants = ["lines", "ring"] as const;

const SpinnerRootPropsDefs = {
  /**
   * Animates eight fading lines or a continuous arc.
   * Omit the variant for a static, font-sized graphic.
   */
  variant: {
    type: "enum",
    values: SpinnerVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof SpinnerVariants)[number]>,

  /**
   * Exposes a loading status to screen readers. Omit when another
   * element already describes the operation.
   * @example label="Loading documents"
   */
  label: {
    type: "string",
  } satisfies PropDef<string>,
} as const;

type SpinnerRootInternalProps = GetPropDefTypes<typeof SpinnerRootPropsDefs>;

export { SpinnerRootPropsDefs, SpinnerVariants };
export type { SpinnerRootInternalProps };
