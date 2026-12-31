import { GetPropDefTypes, PropDef } from "../../../props/prop-def";

const ProgressBarFillPropsDefs = {
  /**
   * Width of this segment as a fraction of the track (0 to 1).
   */
  value: {
    type: "number",
  } satisfies PropDef<number>,

  /**
   * Show this segment without counting it toward completion.
   * Use for queued or buffered work that has yet to finish.
   */
  decorative: {
    type: "boolean",
    default: false,
  } satisfies PropDef<boolean>,
} as const;

type ProgressBarFillInternalProps = GetPropDefTypes<
  typeof ProgressBarFillPropsDefs
>;

export type { ProgressBarFillInternalProps };
export { ProgressBarFillPropsDefs };
