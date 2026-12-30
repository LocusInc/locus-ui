import {
  GetPropDefTypes,
  PropDef,
  ReactNodePropDef,
} from "../../../props/prop-def";

const PortalRootPropsDefs = {
  /** Keep focus inside the dialog and make the rest of the page inert. */
  modal: {
    type: "boolean",
    default: false,
  } satisfies PropDef<boolean>,

  /** Controlled open state. Omit to let the portal manage its own state. */
  open: {
    type: "boolean",
  } satisfies PropDef<boolean>,

  /** Callback fired when the open state changes. */
  onOpenChange: {
    type: "function",
  } satisfies PropDef<(open: boolean) => void>,

  /** Whether the portal is open by default (uncontrolled). */
  defaultOpen: {
    type: "boolean",
    default: false,
  } satisfies PropDef<boolean>,

  /** Custom anchor element ref. If not provided, the trigger is used as anchor. */
  anchorRef: {
    type: "reactNode",
  } as ReactNodePropDef<React.RefObject<HTMLElement | null>>,
};

type PortalRootInternalProps = GetPropDefTypes<typeof PortalRootPropsDefs>;

export type { PortalRootInternalProps };
export { PortalRootPropsDefs };
