import { GetPropDefTypes, PropDef } from "../../props/prop-def";

const BoxElements = [
  "div",
  "span",
  "section",
  "article",
  "aside",
  "header",
  "footer",
  "nav",
  "main",
  "ul",
  "ol",
  "li",
] as const;

type BoxElement = (typeof BoxElements)[number];

const BoxPropsDefs = {
  /** Select the HTML element that describes the box's content. */
  as: {
    type: "enum",
    values: BoxElements,
    default: "div",
  } satisfies PropDef<BoxElement>,
} as const;

type BoxInternalProps = GetPropDefTypes<typeof BoxPropsDefs>;

export { BoxPropsDefs };
export type { BoxElement, BoxInternalProps };
