import { GetPropDefTypes, PropDef } from "../../props/prop-def";

const TextAs = [
  "p",
  "span",
  "div",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "strong",
  "em",
  "small",
  "s",
  "b",
  "i",
  "u",
  "mark",
  "sub",
  "sup",
  "abbr",
  "code",
  "kbd",
  "time",
  "cite",
  "del",
  "ins",
] as const;

const TextWeights = [
  "thin",
  "extralight",
  "light",
  "normal",
  "medium",
  "semibold",
  "bold",
  "extrabold",
  "black",
  100,
  200,
  300,
  400,
  500,
  600,
  700,
  800,
  900,
] as const;

const TextPropsDefs = {
  /** Applies a muted color without changing native semantics or interaction. */
  disabled: {
    type: "boolean",
    dataAttr: "disabled",
  } satisfies PropDef<boolean>,
  /**
   * Sets the semantic element of the text such as **p**, **span**, or **strong**.
   *
   * @example
   * as="p"
   * as="span"
   * as="em"
   */
  as: {
    type: "enum",
    values: TextAs,
    default: "p",
  } satisfies PropDef<(typeof TextAs)[number]>,
  /** Sets the font weight using a named weight or a number from 100 to 900.
   *
   * @example
   * weight="bold"
   * weight="900"
   */
  weight: {
    type: "enum",
    values: TextWeights,
    dataAttr: "weight",
  } satisfies PropDef<(typeof TextWeights)[number]>,
};

type TextInternalProps = GetPropDefTypes<typeof TextPropsDefs>;

type TextElement = (typeof TextAs)[number];

export type { TextInternalProps };
export { TextPropsDefs };
export type { TextElement };
