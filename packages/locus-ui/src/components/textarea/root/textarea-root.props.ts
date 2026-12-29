import { GetPropDefTypes, PropDef } from "../../../props/prop-def";

const TextAreaRootPropsDefs = {
  /** Initial number of visible rows. */
  rows: {
    type: "number",
    default: 3,
  } satisfies PropDef<number>,

  /** Grow from rows to maxRows as text wraps. */
  autoGrow: {
    type: "boolean",
    dataAttr: "auto-grow",
  } satisfies PropDef<boolean>,

  /** Maximum number of visible rows when autoGrow is enabled. */
  maxRows: {
    type: "number",
    default: 8,
  } satisfies PropDef<number>,

  /** Show remaining characters when maxLength is set. */
  showCount: {
    type: "boolean",
  } satisfies PropDef<boolean>,
} as const;

type TextAreaRootInternalProps = GetPropDefTypes<typeof TextAreaRootPropsDefs>;

export { TextAreaRootPropsDefs };
export type { TextAreaRootInternalProps };
