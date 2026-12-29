import { createRoot } from "react-dom/client";
import { useState } from "react";
import { Radio } from "../src/components/radio";
import { RadioGroup } from "../src/components/radio-group";
import { Skeleton } from "../src/components/skeleton";

function Example() {
  const [value, setValue] = useState("blue");
  const [changes, setChanges] = useState([]);

  return (
    <form>
      <RadioGroup
        name="plan"
        defaultValue="basic"
        variant="outlined"
        direction="row"
        onValueChange={(next) => setChanges((previous) => [...previous, next])}
      >
        <RadioGroup.Label>Plan</RadioGroup.Label>
        <Radio value="basic"><Radio.Label>Basic</Radio.Label></Radio>
        <Radio value="plus" disabled aria-label="Plus" />
        <Radio value="pro" variant="solid"><Radio.Label>Pro</Radio.Label></Radio>
      </RadioGroup>
      <RadioGroup name="color" value={value} onValueChange={setValue} aria-label="Color">
        <Radio value="blue" aria-label="Blue" />
        <Radio value="red" aria-label="Red" />
      </RadioGroup>
      <RadioGroup required aria-label="First">
        <Radio value="one" aria-label="One" />
      </RadioGroup>
      <RadioGroup aria-label="Second">
        <Radio value="two" aria-label="Two" />
      </RadioGroup>
      <RadioGroup disabled name="locked" defaultValue="yes" aria-label="Locked">
        <Radio value="yes" aria-label="Yes" />
      </RadioGroup>
      <output>{changes.join(",")}</output>
      <button type="reset">Reset</button>
      <Skeleton composite variant="solid">
        <RadioGroup variant="solid">
          <RadioGroup.Label>Delivery</RadioGroup.Label>
          <Radio value="mail"><Radio.Label>Mail</Radio.Label></Radio>
        </RadioGroup>
      </Skeleton>
    </form>
  );
}

createRoot(document.getElementById("root")).render(<Example />);
