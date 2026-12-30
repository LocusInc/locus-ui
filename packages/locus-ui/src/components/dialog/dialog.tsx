import { DialogRoot } from "./root/dialog-root";
import { DialogTrigger } from "./trigger/dialog-trigger";
import { DialogContent } from "./content/dialog-content";
import { DialogTitle } from "./title/dialog-title";
import { DialogDescription } from "./description/dialog-description";
import { DialogBody } from "./body/dialog-body";
import { DialogActions } from "./actions/dialog-actions";
import { DialogClose } from "./close/dialog-close";

export const Dialog = {
  Root: DialogRoot,
  Trigger: DialogTrigger,
  Content: DialogContent,
  Title: DialogTitle,
  Description: DialogDescription,
  Body: DialogBody,
  Actions: DialogActions,
  Close: DialogClose,
};
