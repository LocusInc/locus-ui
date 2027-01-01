"use client";

import { Button, Checkbox, Flex, TextArea } from "@locus-ui/components";
import { ChangeEvent, SubmitEvent, useRef, useState } from "react";

export default function ReviewNote() {
  const [note, setNote] = useState("");
  const [defer, setDefer] = useState(false);
  const [error, setError] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (defer && !note.trim()) {
      setError("Explain why the review needs more time.");
      field.current?.focus();
    } else {
      setError("");
    }
  }

  function handleCheckedChange(checked: boolean) {
    setDefer(checked);
    setError("");
  }

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setNote(event.currentTarget.value);
    setError("");
  }

  return (
    <form
      className="w-full max-w-80"
      noValidate
      onSubmit={handleSubmit}
    >
      <Flex direction="column" gap="3">
        <Checkbox
          variant="outlined"
          checked={defer}
          onCheckedChange={handleCheckedChange}
        >
          <Checkbox.Label>Defer decision</Checkbox.Label>
        </Checkbox>
        <TextArea.Root
          ref={field}
          name="note"
          variant="outlined"
          required={defer}
          rows={3}
          autoGrow
          maxRows={6}
          maxLength={1000}
          showCount
          value={note}
          onChange={handleChange}
        >
          <TextArea.Label>Review note</TextArea.Label>
          <TextArea.Description>
            {defer ? "Explain the delay." : "Optional for this review."}
          </TextArea.Description>
          <TextArea.Error>{error}</TextArea.Error>
        </TextArea.Root>
        <Button type="submit" variant="solid">
          Validate note
        </Button>
      </Flex>
    </form>
  );
}
