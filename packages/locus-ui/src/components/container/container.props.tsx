import { DirectionPropDef, PaddingPropDefs } from "../../props";
import { GetPropDefTypes, PropDef } from "../../props/prop-def";

const ContainerElements = [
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

type ContainerElement = (typeof ContainerElements)[number];

const ContainerPropsDefs = {
  /** Select the HTML element that describes the container's content. */
  as: {
    type: "enum",
    values: ContainerElements,
    default: "div",
  } satisfies PropDef<ContainerElement>,

  /** Enable flex layout along the chosen axis. */
  direction: {
    type: "enum",
    values: DirectionPropDef.direction.values,
    dataAttr: "direction",
  } satisfies PropDef<"row" | "column">,

  /** Limit the container's width with a CSS value such as 64rem or 70ch. */
  maxWidth: {
    type: "string",
  } satisfies PropDef<string>,

  /** Center the container horizontally using automatic inline margins. */
  centered: {
    type: "boolean",
    dataAttr: "centered",
  } satisfies PropDef<boolean>,

  /** Apply the shared horizontal padding scale at one or more breakpoints. */
  gutter: {
    type: "enum",
    values: PaddingPropDefs.px.values,
    dataAttr: PaddingPropDefs.px.dataAttr,
    responsive: true,
  } satisfies PropDef<(typeof PaddingPropDefs.px.values)[number]>,
} as const;

type ContainerInternalProps = GetPropDefTypes<typeof ContainerPropsDefs>;

export { ContainerPropsDefs };
export type { ContainerElement, ContainerInternalProps };
