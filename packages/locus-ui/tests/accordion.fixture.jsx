import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Accordion } from "../src/components/accordion";

function Example() {
  const [value, setValue] = useState("account");

  return (
    <form>
      <Accordion.Root variant="muted">
        <Accordion.Item>
          <Accordion.Header>First</Accordion.Header>
          <Accordion.Content>
            <input aria-label="Name" />
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item>
          <Accordion.Header disabled>Disabled</Accordion.Header>
          <Accordion.Content>Unavailable</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item>
          <Accordion.Header headingLevel={4}>Last</Accordion.Header>
          <Accordion.Content>Last panel</Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>

      <Accordion.Root headingLevel={2} value={value} onValueChange={setValue}>
        <Accordion.Item value="account">
          <Accordion.Header id="account-header">Account</Accordion.Header>
          <Accordion.Content id="account-panel" region>
            <button type="button" onClick={() => setValue(null)}>
              Close
            </button>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>

      <Accordion.Root multiple variant="outlined">
        {["One", "Two"].map((label) => (
          <Accordion.Item key={label} open>
            <Accordion.Header>{label}</Accordion.Header>
            <Accordion.Content>{label} panel</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </form>
  );
}

createRoot(document.getElementById("root")).render(<Example />);
