import { createRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Dropdown } from "../src/components/dropdown";

window.calls = [];
window.childRef = createRef();
window.triggerRef = createRef();

function record(event) {
  window.calls.push(event.currentTarget.textContent);
}

function cancel(event) {
  event.preventDefault();
}

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button>Before</button>
      <Dropdown.Root variant="outlined" open={open} onOpenChange={setOpen}>
        <Dropdown.Trigger
          asChild
          ref={window.triggerRef}
          className="trigger"
          onClick={() => window.calls.push("trigger")}
        >
          <button
            id="actions"
            className="child"
            ref={window.childRef}
            onClick={record}
          >
            Actions
          </button>
        </Dropdown.Trigger>
        <Dropdown.Content id="choices">
          <Dropdown.Item disabled onSelect={record}>
            Archive
          </Dropdown.Item>
          <Dropdown.Item
            leadingIcon="*"
            closeOnSelect={false}
            onSelect={record}
          >
            Edit
          </Dropdown.Item>
          <Dropdown.Separator />
          <Dropdown.Root>
            <Dropdown.Trigger asChild>
              <Dropdown.Item trailingIcon=">">Export</Dropdown.Item>
            </Dropdown.Trigger>
            <Dropdown.Content>
              <Dropdown.Item disabled>PDF</Dropdown.Item>
              <Dropdown.Item onSelect={record}>CSV</Dropdown.Item>
              <Dropdown.Item>HTML</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown.Root>
          <Dropdown.Root>
            <Dropdown.Trigger asChild>
              <Dropdown.Item disabled>Unavailable</Dropdown.Item>
            </Dropdown.Trigger>
            <Dropdown.Content>
              <Dropdown.Item>Hidden</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown.Root>
          <Dropdown.Item textValue="email" onSelect={cancel}>
            Send
          </Dropdown.Item>
          <Dropdown.Item
            onSelect={() => document.getElementById("after").focus()}
          >
            Move
          </Dropdown.Item>
          <Dropdown.Item destructive onSelect={record}>
            Delete
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown.Root>
      <button id="after">After</button>
      <Dropdown.Root>
        <Dropdown.Trigger>Filters</Dropdown.Trigger>
        <Dropdown.Content mode="custom" role="group" aria-label="Filters">
          <input aria-label="Search" />
          <button
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
              }
            }}
          >
            Apply
          </button>
        </Dropdown.Content>
      </Dropdown.Root>
      <Dropdown.Root defaultOpen>
        <Dropdown.Trigger>Empty</Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item disabled>Disabled</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown.Root>
      <Dropdown.Root>
        <Dropdown.Trigger asChild>
          <button onClick={cancel}>Cancel</button>
        </Dropdown.Trigger>
        <Dropdown.Content>Never</Dropdown.Content>
      </Dropdown.Root>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Example />);
