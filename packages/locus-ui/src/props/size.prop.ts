import { GetPropDefTypes, PropDef } from "./prop-def";

const Sizes = ["xs", "sm", "md", "lg", "xl"] as const;

const SizePropDef = {
  /**
   * Selects a size from "xs", "sm", "md", "lg", or "xl".
   * Styled controls default to "md". The scale adjusts their minimum height,
   * text, and icons. Components that support custom sizes also accept CSS lengths.
   *
   * @example size="sm"
   * @example size="3rem"
   */
  size: {
    type: "enum | string",
    values: Sizes,
    dataAttr: "size",
    className: "size",
  } satisfies PropDef<(typeof Sizes)[number]>,
};

type SizeProp = GetPropDefTypes<typeof SizePropDef>;

export type { SizeProp };
export { SizePropDef, Sizes };
