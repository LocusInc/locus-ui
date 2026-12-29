import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
  ReactNodePropDef,
} from "../../../props/prop-def";

const CalloutVariants = ["solid", "outlined", "muted", "clear"] as const;

const CalloutRootPropDefs = {
  /**
   * Sets the variant style of the callout ("solid", "outlined", "muted", or "clear").
   * Omit to render the message without Callout styles.
   */
  variant: {
    type: "enum",
    values: CalloutVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof CalloutVariants)[number]>,

  /** Optional color shortcut. Explicit color takes precedence. Defaults to primary when both are omitted. */
  severity: {
    type: "enum",
    values: ["info", "success", "warning", "error"],
    dataAttr: "severity",
  } satisfies PropDef<"info" | "success" | "warning" | "error">,

  /** Announce updates politely or urgently. Passive messages have no live role. */
  announcement: {
    type: "enum",
    values: ["passive", "polite", "urgent"],
    default: "passive",
    dataAttr: "announcement",
  } satisfies PropDef<"passive" | "polite" | "urgent">,

  /** Decorative icon beside the message. */
  icon: {
    type: "reactNode",
  } as ReactNodePropDef,

  /** Controlled visibility. */
  open: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /** Initial visibility when uncontrolled. */
  defaultOpen: {
    type: "boolean",
    default: true,
  } satisfies PropDef<boolean>,

  /** Called when the dismiss control requests a visibility change. */
  onOpenChange: {
    type: "function",
  } as FunctionPropDef<(open: boolean) => void>,
} as const;

type CalloutRootInternalProps = GetPropDefTypes<typeof CalloutRootPropDefs>;

export { CalloutRootPropDefs, CalloutVariants };
export type { CalloutRootInternalProps };
