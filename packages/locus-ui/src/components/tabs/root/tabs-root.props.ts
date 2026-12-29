import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
} from "../../../props/prop-def";

const TabsVariants = ["solid", "outlined", "muted", "clear"] as const;

const TabsRootPropDefs = {
  /**
   * Sets the variant style of the tabs ("solid", "outlined", "muted", or "clear").
   */
  variant: {
    type: "enum",
    values: TabsVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof TabsVariants)[number]>,

  /** Selected tab in controlled mode. */
  value: {
    type: "string",
  } satisfies PropDef<string>,

  /** Initial tab. Defaults to the first enabled trigger. */
  defaultValue: {
    type: "string",
  } satisfies PropDef<string>,

  onValueChange: {
    type: "function",
  } as FunctionPropDef<(value: string) => void>,

  /** Manual mode moves focus without switching panels until activation. */
  activationMode: {
    type: "enum",
    values: ["automatic", "manual"],
    default: "manual",
    dataAttr: "activation-mode",
  } satisfies PropDef<"automatic" | "manual">,

  /** Preserve inactive panel children and their local state. */
  keepMounted: {
    type: "boolean",
    default: true,
  } satisfies PropDef<boolean>,
} as const;

type TabsRootInternalProps = GetPropDefTypes<typeof TabsRootPropDefs>;

export { TabsRootPropDefs, TabsVariants };
export type { TabsRootInternalProps };
