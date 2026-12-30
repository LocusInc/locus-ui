import type { GetPropDefTypes, PropDef } from "../../props/prop-def";

const KbdVariants = ["solid", "outlined", "muted", "clear"] as const;

const KbdRootPropsDefs = {
  /**
   * Styles the keycap as solid, outlined, muted, or clear.
   * Omit the variant to keep the browser's native keyboard text styling.
   */
  variant: {
    type: "enum",
    values: KbdVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof KbdVariants)[number]>,
} as const;

type KbdRootInternalProps = GetPropDefTypes<typeof KbdRootPropsDefs>;

export { KbdRootPropsDefs, KbdVariants };
export type { KbdRootInternalProps };
