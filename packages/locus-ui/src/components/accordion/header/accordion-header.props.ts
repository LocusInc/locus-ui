import { GetPropDefTypes, PropDef } from "../../../props/prop-def";
import {
  AccordionHeadingLevels,
  type HeadingLevel,
} from "../root/accordion-root.props";

const AccordionHeaderPropDefs = {
  /** Overrides the heading level inherited from Accordion.Root. */
  headingLevel: {
    type: "enum",
    values: AccordionHeadingLevels,
  } satisfies PropDef<HeadingLevel>,

  /** Native button value. Expansion is managed by Accordion.Item. */
  value: {
    type: "string",
  } satisfies PropDef<string>,
};

type AccordionHeaderInternalProps = GetPropDefTypes<
  typeof AccordionHeaderPropDefs
>;

export type { AccordionHeaderInternalProps };
export { AccordionHeaderPropDefs };
