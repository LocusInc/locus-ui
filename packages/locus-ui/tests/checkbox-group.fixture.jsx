import { createRoot } from "react-dom/client";
import { useState } from "react";
import { Checkbox } from "../src/components/checkbox";
import { CheckBoxGroup } from "../src/components/checkbox-group";
import { Skeleton } from "../src/components/skeleton";

function Example() {
  const [channels, setChannels] = useState(["email"]);
  const [changes, setChanges] = useState([]);
  const [edited, setEdited] = useState(false);

  return (
    <form>
      <CheckBoxGroup
        name="permissions"
        defaultValue={["read"]}
        variant="outlined"
        direction="row"
        onValueChange={(values) => setChanges((previous) => [...previous, values])}
      >
        <CheckBoxGroup.Label>Permissions</CheckBoxGroup.Label>
        <Checkbox.Root value="read">
          <Checkbox.Label>Read</Checkbox.Label>
        </Checkbox.Root>
        <Checkbox value="edit" variant="solid" onCheckedChange={setEdited}>
          <Checkbox.Label>Edit</Checkbox.Label>
        </Checkbox>
        <Checkbox value="delete" disabled aria-label="Delete" />
        <Checkbox value="admin" readonly aria-label="Admin" />
      </CheckBoxGroup>
      <CheckBoxGroup.Root
        name="channels"
        aria-label="Channels"
        value={channels}
        onValueChange={setChannels}
      >
        <Checkbox value="email" aria-label="Email" />
        <Checkbox value="sms" aria-label="SMS" />
      </CheckBoxGroup.Root>
      <CheckBoxGroup name="locked" disabled defaultValue={["yes"]} aria-label="Locked">
        <Checkbox value="yes" aria-label="Yes" />
      </CheckBoxGroup>
      <Checkbox name="extra" variant="muted" aria-label="Extra" />
      <output>{JSON.stringify({ changes, edited })}</output>
      <button type="reset">Reset</button>
      <Skeleton composite variant="solid">
        <CheckBoxGroup variant="solid">
          <CheckBoxGroup.Label>Subscriptions</CheckBoxGroup.Label>
          <Checkbox value="news">
            <Checkbox.Label>News</Checkbox.Label>
          </Checkbox>
        </CheckBoxGroup>
      </Skeleton>
    </form>
  );
}

createRoot(document.getElementById("root")).render(<Example />);
