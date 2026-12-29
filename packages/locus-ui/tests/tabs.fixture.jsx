import { createRoot } from "react-dom/client";
import { useState } from "react";
import { Tabs } from "../src/components/tabs";
import { Skeleton } from "../src/components/skeleton";

function Example() {
  const [value, setValue] = useState("model");
  const [changes, setChanges] = useState([]);
  const [count, setCount] = useState(0);

  return (
    <>
      <Tabs.Root variant="clear" activationMode="automatic" style={{ width: 235 }}>
        <Tabs.List aria-label="Review">
          <Tabs.Trigger value="locked" disabled>Locked</Tabs.Trigger>
          <Tabs.Trigger value="model" icon={<span>★</span>} count={count}>Model</Tabs.Trigger>
          <Tabs.Trigger value="drawings">Drawings</Tabs.Trigger>
          <Tabs.Trigger value="archived" disabled>Archived</Tabs.Trigger>
          <Tabs.Trigger value="notes">Notes</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="locked">Locked</Tabs.Content>
        <Tabs.Content value="model" tabIndex={-1} style={{ height: 80, overflow: "auto" }}>
          <input aria-label="Find drawing" />
          <div style={{ height: 400 }}>Viewer</div>
        </Tabs.Content>
        <Tabs.Content value="drawings">Floor plan</Tabs.Content>
        <Tabs.Content value="archived">Archive</Tabs.Content>
        <Tabs.Content value="notes">Open issues</Tabs.Content>
      </Tabs.Root>
      <button onClick={() => setCount(1234567)}>Update count</button>
      <Tabs.Root
        value={value}
        variant="muted"
        keepMounted={false}
        onValueChange={(next) => {
          setValue(next);
          setChanges((previous) => [...previous, next]);
        }}
      >
        <Tabs.List aria-label="Manual">
          <Tabs.Trigger value="model">View</Tabs.Trigger>
          <Tabs.Trigger value="notes">Edit</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="model">Preview</Tabs.Content>
        <Tabs.Content value="notes"><input aria-label="Draft" /></Tabs.Content>
      </Tabs.Root>
      <output>{changes.join(",")}</output>
      <Skeleton composite variant="solid">
        <Tabs.Root variant="solid">
          <Tabs.List aria-label="Loading">
            <Tabs.Trigger value="one">Loading</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="one">Content</Tabs.Content>
        </Tabs.Root>
      </Skeleton>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Example />);
