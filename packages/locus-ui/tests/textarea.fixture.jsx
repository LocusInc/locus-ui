import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Input } from "../src/components/input";
import { Skeleton } from "../src/components/skeleton";
import { TextArea } from "../src/components/textarea";

function Editor() {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [required, setRequired] = useState(false);
  const ref = useRef(null);

  return (
    <form style={{ width: 220 }} onSubmit={(event) => event.preventDefault()}>
      <Input.Root variant="outlined" type="email" htmlSize={12} name="author">
        <Input.Label>Author</Input.Label>
        <Input.Description>Work email</Input.Description>
      </Input.Root>
      <TextArea.Root
        variant="outlined"
        name="note"
        defaultValue="Sheet A"
        rows={2}
        maxLength={50}
        showCount
        startSlot={<TextArea.Slot>#</TextArea.Slot>}
      >
        <TextArea.Label>Note</TextArea.Label>
      </TextArea.Root>
      <span id="external">Decision record</span>
      <TextArea.Root
        ref={ref}
        id="reason"
        name="reason"
        variant="outlined"
        rows={2}
        autoGrow
        maxRows={4}
        maxLength={1000}
        showCount
        required={required}
        value={draft}
        onChange={(event) => setDraft(event.currentTarget.value)}
        aria-describedby="external"
      >
        <TextArea.Label>Explanation</TextArea.Label>
        <TextArea.Description>Include the drawing reference.</TextArea.Description>
        <TextArea.Error>{error}</TextArea.Error>
      </TextArea.Root>
      <button type="button" onClick={() => setRequired(true)}>Defer</button>
      <button type="button" onClick={() => setError("Include a reason")}>Validate</button>
      <button type="button" onClick={() => setError("Save failed")}>Save</button>
      <button type="button" onClick={() => ref.current.focus()}>Focus</button>
      <button type="reset">Reset</button>
      <div style={{ display: "flex" }}>
        <TextArea.Root variant="muted" readOnly defaultValue="Revision B approved.">
          <TextArea.Label>Read-only note</TextArea.Label>
        </TextArea.Root>
        <TextArea.Root variant="muted" disabled name="disabled">
          <TextArea.Label>Disabled</TextArea.Label>
        </TextArea.Root>
      </div>
      <TextArea.Root readOnly name="drawing" aria-label="Drawing" value="A-12" />
      <Skeleton composite variant="solid">
        <TextArea.Root variant="muted" showCount maxLength={50}>
          <TextArea.Label>Loading</TextArea.Label>
        </TextArea.Root>
      </Skeleton>
    </form>
  );
}

createRoot(document.getElementById("root")).render(<Editor />);
