import { createRoot } from "react-dom/client";
import { useState } from "react";
import { Radio } from "../src/components/radio";
import { Skeleton } from "../src/components/skeleton";

function Example() {
  const [choice, setChoice] = useState("A");

  return (
    <form>
      <Radio name="frequency" value="daily" variant="solid" defaultChecked>
        <Radio.Label>Daily</Radio.Label>
      </Radio>
      <Radio name="frequency" variant="outlined" disabled aria-label="Disabled" />
      <Radio name="frequency" value="weekly" variant="muted" id="weekly">
        <Radio.Indicator variant="outlined" size="sm" />
        <Radio.Label>Weekly</Radio.Label>
      </Radio>
      <Radio name="native" required aria-label="Native" />
      {["A", "B"].map((value) => (
        <Radio
          key={value}
          name="controlled"
          value={value}
          variant="solid"
          checked={choice === value}
          onCheckedChange={() => setChoice(value)}
        >
          <Radio.Label>{value}</Radio.Label>
        </Radio>
      ))}
      <output>{choice}</output>
      <button type="reset">Reset</button>
      <Skeleton composite variant="solid">
        <Radio variant="solid" defaultChecked>
          <Radio.Label>Loading</Radio.Label>
        </Radio>
      </Skeleton>
    </form>
  );
}

createRoot(document.getElementById("root")).render(<Example />);
