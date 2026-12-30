import {
  FunctionPropDef,
  GetPropDefTypes,
  PropDef,
  ValueOrArrayPropDef,
} from "../../../props/prop-def";

const AccordionVariants = ["solid", "outlined", "muted", "clear"] as const;

export const AccordionHeadingLevels = [1, 2, 3, 4, 5, 6] as const;
export type HeadingLevel = (typeof AccordionHeadingLevels)[number];

const AccordionRootPropsDefs = {
  /** Default heading level for all headers in this accordion. */
  headingLevel: {
    type: "enum",
    values: AccordionHeadingLevels,
    default: 3,
  } as const satisfies PropDef<HeadingLevel>,

  /**
   * Sets the variant style of the accordion ("solid", "outlined", "muted", or "clear").
   */
  variant: {
    type: "enum",
    values: AccordionVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof AccordionVariants)[number]>,

  /**
   * Allows multiple accordion items to be expanded simultaneously when set to true.
   */
  multiple: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /**
   * The expanded item or items. Pass null to collapse all items.
   */
  value: {
    type: "value | array",
    nullable: true,
  } satisfies PropDef<string> as ValueOrArrayPropDef<string> & { nullable: true },

  /**
   * Callback fired when the value of the accordion changes.
   */
  onValueChange: {
    type: "function",
  } satisfies FunctionPropDef<
    (value: string | string[] | null) => void
  > as FunctionPropDef<(value: string | string[] | null) => void>,
};

type AccordionRootInternalProps = GetPropDefTypes<
  typeof AccordionRootPropsDefs
>;

export type { AccordionRootInternalProps };
export { AccordionRootPropsDefs, AccordionVariants };
