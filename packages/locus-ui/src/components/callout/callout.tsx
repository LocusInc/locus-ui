import { CalloutAction } from "./action/callout-action";
import { CalloutDescription } from "./description/callout-description";
import { CalloutDismiss } from "./dismiss/callout-dismiss";
import { CalloutRoot } from "./root/callout-root";
import { CalloutTitle } from "./title/callout-title";

export const Callout = {
  Root: CalloutRoot,
  Title: CalloutTitle,
  Description: CalloutDescription,
  Action: CalloutAction,
  Dismiss: CalloutDismiss,
};
