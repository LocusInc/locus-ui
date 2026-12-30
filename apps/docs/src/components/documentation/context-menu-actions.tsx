"use client";

import { useState } from "react";
import { Button, ContextMenu, Flex, Panel, Text } from "@locus-ui/components";

export default function SheetActions() {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [copies, setCopies] = useState(0);

  function handleOpen() {
    setOpen(true);
  }

  function handlePin() {
    setPinned(!pinned);
  }

  function handleDuplicate() {
    setCopies(copies + 1);
  }

  return (
    <ContextMenu.Root variant="outlined" open={open} onOpenChange={setOpen}>
      <ContextMenu.Trigger aria-label="Floor plan" className="w-full max-w-md">
        <Panel variant="outlined" p="4">
          <Flex align="center" justify="between" wrap="wrap" gap="3">
            <Flex direction="column" gap="1" role="status">
              <Text weight="semibold">Floor plan{pinned && " · Pinned"}</Text>
              <Text size="sm">Copies made: {copies}</Text>
            </Flex>
            <Button variant="muted" aria-haspopup="menu" aria-expanded={open} onClick={handleOpen}>
              Actions
            </Button>
          </Flex>
        </Panel>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item onSelect={handlePin}>
          {pinned ? "Unpin" : "Pin"}
        </ContextMenu.Item>
        <ContextMenu.Item onSelect={handleDuplicate}>Duplicate</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item disabled>Archive</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
}
