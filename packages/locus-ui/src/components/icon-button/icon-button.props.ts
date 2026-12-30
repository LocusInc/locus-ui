import type { ReactElement } from "react";
import type { GetPropDefTypes, PropDef, ReactNodePropDef } from "../../props/prop-def";

const IconButtonPropDefs = {
  /** A single decorative icon. The button supplies its accessible name. */
  children: {
    type: "reactNode",
    required: true,
  } as ReactNodePropDef<ReactElement>,

  /**
   * Sets aria-label so screen readers can announce the action when there
   * is no visible text. Supply label or labelledBy for every icon button.
   * @example label="Next page"
   */
  label: {
    type: "string",
  } satisfies PropDef<string>,

  /**
   * Sets aria-labelledby to the ID of text that already names the action.
   * This keeps the accessible name in sync with the visible text.
   * @example labelledBy="next-page-label"
   */
  labelledBy: {
    type: "string",
  } satisfies PropDef<string>,
} as const;

type IconButtonInternalProps = GetPropDefTypes<typeof IconButtonPropDefs>;

export { IconButtonPropDefs };
export type { IconButtonInternalProps };
