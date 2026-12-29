import { InputDescription } from "../input/description/input-description";
import { InputError } from "../input/error/input-error";
import { InputLabel } from "../input/label/input-label";
import { InputSlot } from "../input/slot/input-slot";
import { TextAreaRoot } from "./root/textarea-root";

export const TextArea = {
  Root: TextAreaRoot,
  Label: InputLabel,
  Description: InputDescription,
  Error: InputError,
  Slot: InputSlot,
};
