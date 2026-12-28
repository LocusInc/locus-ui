"use client";

import { createPortalAction, PortalActionProps } from "../utils/portal-action";

export type PortalCloseProps = PortalActionProps;

export const PortalClose = createPortalAction("Close");
