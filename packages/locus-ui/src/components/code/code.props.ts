import { GetPropDefTypes, PropDef } from "../../props/prop-def";

const CodeVariants = ["solid", "outlined", "muted", "clear"] as const;

const CodeRootPropsDefs = {
  /**
   * Sets the variant style of the code ("solid", "outlined", "muted", or "clear").
   * Omit for native code styling.
   */
  variant: {
    type: "enum",
    values: CodeVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof CodeVariants)[number]>,

  /** Display a block of code that preserves indentation and line breaks. */
  multiline: {
    type: "boolean",
    dataAttr: "multiline",
  } satisfies PropDef<boolean>,
} as const;

type CodeRootInternalProps = GetPropDefTypes<typeof CodeRootPropsDefs>;

export { CodeRootPropsDefs, CodeVariants };
export type { CodeRootInternalProps };
