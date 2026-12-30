import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";

const DialogRootPropDefs = {
  /** Controlled visibility. */
  open: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /** Initial visibility when uncontrolled. */
  defaultOpen: {
    type: "boolean",
    default: false,
  } satisfies PropDef<boolean>,

  /** Receives requests to open or close the dialog. */
  onOpenChange: {
    type: "function",
  } as FunctionPropDef<(open: boolean) => void>,
} as const;

type DialogRootInternalProps = GetPropDefTypes<typeof DialogRootPropDefs>;

export { DialogRootPropDefs };
export type { DialogRootInternalProps };
