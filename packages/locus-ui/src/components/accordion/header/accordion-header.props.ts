import { GetPropDefTypes, PropDef, ReactNodePropDef } from "../../../props/prop-def";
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

  /** Content before the heading, such as an independent selection checkbox. */
  startSlot: {
    type: "reactNode",
  } as ReactNodePropDef,

  /** Content between the heading and the chevron, such as a status badge or an independent button. */
  endSlot: {
    type: "reactNode",
  } as ReactNodePropDef,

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
