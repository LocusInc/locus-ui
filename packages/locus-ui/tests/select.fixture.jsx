import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Select } from "../src/components/select";

function Example() {
  const [fruit, setFruit] = useState("apple");
  const [changes, setChanges] = useState(0);

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <button type="button">Before</button>
      <Select.Root
        name="fruit"
        variant="outlined"
        value={fruit}
        onValueChange={(value) => {
          setFruit(value);
          setChanges((count) => count + 1);
        }}
      >
        <Select.Label position="inside">Fruit</Select.Label>
        <Select.Trigger id="fruit" />
        <Select.Content id="choices">
          <Select.Group title="Orchard">
            <Select.Item value="apple">Apple</Select.Item>
            <Select.Item value="apricot" disabled>Apricot</Select.Item>
          </Select.Group>
          <Select.Separator />
          <Select.Item value="banana" id="banana">Banana</Select.Item>
          <Select.Item value="blue" textValue="Blueberry"><span>Berry</span></Select.Item>
        </Select.Content>
      </Select.Root>
      <button type="button">After</button>
      <output>{changes}</output>

      <Select.Root name="city" required placeholder="Choose a city">
        <Select.Label>City</Select.Label>
        <Select.Trigger />
        <Select.Content>
          <Select.Item value="toronto">Toronto</Select.Item>
          <Select.Item value="ottawa">Ottawa</Select.Item>
        </Select.Content>
      </Select.Root>
      <Select.Root name="disabled" disabled aria-label="Unavailable" defaultValue="one">
        <Select.Trigger />
        <Select.Content><Select.Item value="one">One</Select.Item></Select.Content>
      </Select.Root>
      <Select.Root name="number" defaultValue="1" variant="solid" aria-label="Number">
        <Select.Trigger />
        <Select.Content>
          {Array.from({ length: 40 }, (_, index) => (
            <Select.Item key={index} value={String(index)}>{index}</Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
      <button type="submit">Submit</button>
      <button type="reset">Reset</button>
      {["top", "bottom", "left", "right", "inside"].map((position) => (
        <Select.Root key={position} variant="outlined" placeholder="Choose">
          <Select.Label position={position}>{position}</Select.Label>
          <Select.Trigger />
          <Select.Content>
            <Select.Item value="a">First</Select.Item>
            <Select.Item value="b">Second</Select.Item>
          </Select.Content>
        </Select.Root>
      ))}
    </form>
  );
}

createRoot(document.getElementById("root")).render(<Example />);
