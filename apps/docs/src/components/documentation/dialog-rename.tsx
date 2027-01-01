"use client";

import { ChangeEvent, SubmitEvent, useId, useRef, useState } from "react";
import { Button, Dialog, Input } from "@locus-ui/components";

export default function RenameSheet() {
  const formId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Floor plan");
  const [draft, setDraft] = useState(name);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  function changeOpen(next: boolean) {
    if (saving) {
      return;
    }

    if (next) {
      setDraft(name);
      setError("");
      setFailed(false);
    }

    setOpen(next);
  }

  async function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saving) {
      return;
    }

    if (!draft.trim()) {
      setError("Enter a sheet name.");
      input.current?.focus();

      return;
    }

    setSaving(true);
    setError("");
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSaving(false);

    if (!failed) {
      setFailed(true);
      setError("Couldn’t save your changes. Try again.");
      input.current?.focus();

      return;
    }

    setName(draft.trim());
    setOpen(false);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setDraft(event.currentTarget.value);
    setError("");
  }

  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Trigger variant="outlined">Rename {name}</Dialog.Trigger>
      <Dialog.Content variant="outlined" initialFocus={() => input.current}>
        <Dialog.Title>Rename sheet</Dialog.Title>
        <Dialog.Body>
          <form id={formId} onSubmit={save} className="p-1">
            <Input.Root
              ref={input}
              variant="outlined"
              value={draft}
              readOnly={saving}
              maxLength={40}
              onChange={handleChange}
            >
              <Input.Label>Sheet name</Input.Label>
              <Input.Error>{error}</Input.Error>
            </Input.Root>
          </form>
        </Dialog.Body>
        <Dialog.Actions>
          <Dialog.Close variant="clear" disabled={saving}>Cancel</Dialog.Close>
          <Button variant="solid" type="submit" form={formId} disabled={saving}>
            {saving ? "Saving…" : failed ? "Retry" : "Save"}
          </Button>
        </Dialog.Actions>
      </Dialog.Content>
    </Dialog.Root>
  );
}
