"use client";

import { useState } from "react";
import { Button, Tabs } from "@locus-ui/components";

export default function ControlledTabs() {
  const [view, setView] = useState("overview");
  const [count, setCount] = useState(9);

  function handleAddDrawing() {
    setCount(count + 1);
  }

  return (
    <Tabs.Root
      className="w-full max-w-72"
      variant="solid"
      value={view}
      onValueChange={setView}
      activationMode="manual"
    >
      <Tabs.List aria-label="Review queue">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="drawings" count={count}>Drawings</Tabs.Trigger>
        <Tabs.Trigger value="requests">Change requests</Tabs.Trigger>
        <Tabs.Trigger value="revisions">Revisions</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">Review the latest submission.</Tabs.Content>
      <Tabs.Content value="drawings">{count} drawings attached.</Tabs.Content>
      <Tabs.Content value="requests">No pending changes.</Tabs.Content>
      <Tabs.Content value="revisions">Revision B is current.</Tabs.Content>
      <Button variant="outlined" size="sm" mt="3" onClick={handleAddDrawing}>
        Add drawing
      </Button>
    </Tabs.Root>
  );
}
