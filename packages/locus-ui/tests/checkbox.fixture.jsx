import { createRoot } from "react-dom/client";
import { useRef, useState } from "react";
import { Checkbox } from "../src/components/checkbox";

function Example() {
  const [checked, setChecked] = useState(false);
  const [changes, setChanges] = useState(0);
  const ref = useRef(null);

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <Checkbox.Root name="terms" required>
        <Checkbox.Label>Terms</Checkbox.Label>
      </Checkbox.Root>
      <Checkbox.Root
        ref={ref}
        id="edit"
        variant="solid"
        name="permissions"
        value="edit"
        checked={checked}
        onCheckedChange={(next) => {
          setChecked(next);
          setChanges((count) => count + 1);
        }}
      >
        <Checkbox.Label position="left">Edit</Checkbox.Label>
      </Checkbox.Root>
      <Checkbox.Root variant="outlined" name="disabled" disabled defaultChecked>
        <Checkbox.Label>Disabled</Checkbox.Label>
      </Checkbox.Root>
      <Checkbox.Root variant="muted" name="fixed" readonly defaultChecked>
        <Checkbox.Label position="right">Fixed</Checkbox.Label>
      </Checkbox.Root>
      <Checkbox.Root variant="outlined" name="permissions" value="read" defaultChecked>
        <Checkbox.Label>Read</Checkbox.Label>
      </Checkbox.Root>
      <Checkbox.Root indeterminate checked>
        <Checkbox.Indicator variant="solid" aria-label="Mixed" size="xs" />
      </Checkbox.Root>
      <Checkbox.Root aria-label="Locked" checked={false} />
      <output>{changes}</output>
      <button type="button" onClick={() => ref.current.focus()}>Focus edit</button>
      <button type="reset">Reset</button>
    </form>
  );
}

createRoot(document.getElementById("root")).render(<Example />);
