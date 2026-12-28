"use client";

import { createPortalAction, PortalActionProps } from "../utils/portal-action";

export type PortalTriggerProps = PortalActionProps;

export const PortalTrigger = createPortalAction("Trigger");
