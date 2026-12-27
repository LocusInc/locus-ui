import { createRoot } from "react-dom/client";
import { useRef, useState } from "react";
import { Switch } from "../src/components/switch";

function Example() {
  const [enabled, setEnabled] = useState(false);
  const [changes, setChanges] = useState(0);
  const ref = useRef(null);

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <Switch.Root name="sync" required>
        <Switch.Label>Sync</Switch.Label>
      </Switch.Root>
      <Switch.Root
        ref={ref}
        id="alerts"
        name="notifications"
        value="alerts"
        checked={enabled}
        variant="solid"
        onCheckedChange={(next) => {
          setEnabled(next);
          setChanges((count) => count + 1);
        }}
      >
        <Switch.Label position="left">Alerts</Switch.Label>
      </Switch.Root>
      <Switch.Root variant="muted" name="disabled" defaultChecked disabled>
        <Switch.Label position="top">Disabled</Switch.Label>
      </Switch.Root>
      <Switch.Root variant="outlined" name="fixed" defaultChecked readonly>
        <Switch.Label position="bottom">Fixed</Switch.Label>
      </Switch.Root>
      <Switch.Root variant="muted" name="audio" size="xs" defaultChecked>
        <Switch.Label position="right">Audio</Switch.Label>
      </Switch.Root>
      <Switch.Root>
        <Switch.Indicator variant="outlined" aria-label="Auto-save" />
      </Switch.Root>
      <Switch.Root aria-label="Locked" checked={false} />
      <output>{changes}</output>
      <button type="button" onClick={() => ref.current.focus()}>Focus alerts</button>
      <button type="reset">Reset</button>
    </form>
  );
}

createRoot(document.getElementById("root")).render(<Example />);
