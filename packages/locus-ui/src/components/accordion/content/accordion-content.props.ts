import { GetPropDefTypes, PropDef } from "../../../props/prop-def";

const AccordionContentPropDefs = {
  /** Exposes the panel as a region landmark named by its accordion header. */
  region: {
    type: "boolean",
  } satisfies PropDef<boolean>,
} as const;

type AccordionContentInternalProps = GetPropDefTypes<
  typeof AccordionContentPropDefs
>;

export type { AccordionContentInternalProps };
export { AccordionContentPropDefs };
