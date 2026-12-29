"use client";

import { ChangeEvent, useState } from "react";
import { Flex, Input, SegmentedControl, Text } from "@locus-ui/components";

const files = [
  { name: "Site plan", status: "review" },
  { name: "Site survey", status: "blocked" },
  { name: "Roof plan", status: "review" },
];

export default function FileFilter() {
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const matches = files.filter((file) =>
    file.name.toLowerCase().includes(query.toLowerCase()),
  );
  const visible = matches.filter((file) => status === "all" || file.status === status);

  function handleQueryChange(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.currentTarget.value);
  }

  return (
    <Flex direction="column" gap="3" className="w-full">
      <Input.Root
        variant="outlined"
        value={query}
        onChange={handleQueryChange}
      >
        <Input.Label>Search files</Input.Label>
      </Input.Root>
      <SegmentedControl.Root
        aria-label="File status"
        variant="muted"
        value={status}
        onValueChange={setStatus}
      >
        <SegmentedControl.Item value="all" count={matches.length}>All</SegmentedControl.Item>
        <SegmentedControl.Item
          value="review"
          count={matches.filter((file) => file.status === "review").length}
        >
          Needs review
        </SegmentedControl.Item>
        <SegmentedControl.Item
          value="blocked"
          count={matches.filter((file) => file.status === "blocked").length}
        >
          Blocked
        </SegmentedControl.Item>
      </SegmentedControl.Root>
      <Flex direction="column" gap="1" aria-live="polite">
        {visible.map((file) => <Text key={file.name}>{file.name}</Text>)}
        {!visible.length && <Text>No matching files.</Text>}
      </Flex>
    </Flex>
  );
}
