import { GetPropDefTypes, PropDef } from "../../props/prop-def";
import { TextPropsDefs } from "../text/text.props";

const LinkVariants = ["solid", "outlined", "muted", "clear"] as const;
const LinkUnderlines = ["always", "hover", "none"] as const;

const LinkRootPropsDefs = {
  /**
   * Sets the variant style of the link ("solid", "outlined", "muted", or "clear").
   * Omit for native anchor styling.
   */
  variant: {
    type: "enum",
    values: LinkVariants,
    dataAttr: "variant",
  } satisfies PropDef<(typeof LinkVariants)[number]>,

  /** Show the underline always, on hover and keyboard focus, or never. */
  underline: {
    type: "enum",
    values: LinkUnderlines,
    dataAttr: "underline",
  } satisfies PropDef<(typeof LinkUnderlines)[number]>,

  /** Remove the destination and skip the link during keyboard navigation. */
  disabled: {
    type: "boolean",
    dataAttr: "disabled",
  } satisfies PropDef<boolean>,

  /** Sets the font weight using the same values as Text. */
  weight: TextPropsDefs.weight,
} as const;

type LinkRootInternalProps = GetPropDefTypes<typeof LinkRootPropsDefs>;

export { LinkRootPropsDefs, LinkUnderlines, LinkVariants };
export type { LinkRootInternalProps };
