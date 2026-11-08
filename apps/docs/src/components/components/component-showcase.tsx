"use client";

import {
  Badge,
  Button,
  Checkbox,
  Flex,
  Input,
  Panel,
  Select,
  Text,
} from "@locus-ui/components";
import { useState } from "react";

export function ComponentShowcase() {
  const [name, setName] = useState("My next project");
  const [visibility, setVisibility] = useState("private");
  const [includeExamples, setIncludeExamples] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <Panel variant="outlined" p="6" radius="lg" className="min-w-0">
      <Flex direction="column" gap="6">
        <Flex align="center" justify="between" gap="4">
          <Text as="h2" className="text-xl font-semibold">
            Make it your own
          </Text>
          <Badge variant="muted">Live components</Badge>
        </Flex>

        <Input.Root
          className="w-full"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setSaved(false);
          }}
        >
          <Input.Label>Project name</Input.Label>
        </Input.Root>

        <Flex gap="4" align="end">
          <Select.Root
            variant="outlined"
            value={visibility}
            onValueChange={(value) => {
              setVisibility(value);
              setSaved(false);
            }}
          >
            <Select.Label position="top">Project visibility</Select.Label>
            <Select.Trigger />

            <Select.Content>
              <Select.Item value="private">Private</Select.Item>
              <Select.Item value="public">Public</Select.Item>
            </Select.Content>
          </Select.Root>

          <Checkbox.Root
            mb="1"
            variant="outlined"
            checked={includeExamples}
            onCheckedChange={(value) => {
              setIncludeExamples(value);
              setSaved(false);
            }}
          >
            <Checkbox.Label>Include starter examples</Checkbox.Label>
          </Checkbox.Root>
        </Flex>

        <Flex gap="4" align="center" wrap="wrap">
          <Button
            variant="solid"
            onClick={() => setSaved(true)}
            disabled={!name.trim()}
          >
            Save preferences
          </Button>

          <Button
            variant="outlined"
            onClick={() => {
              setName("My next project");
              setVisibility("private");
              setIncludeExamples(true);
              setSaved(false);
            }}
          >
            Reset
          </Button>
        </Flex>

        <Text role="status" className="site-muted text-sm">
          {saved
            ? `Saved locally for “${name}”: ${visibility}, ${includeExamples ? "with" : "without"} starter examples.`
            : "Try the controls. This example keeps your changes on this page."}
        </Text>
      </Flex>
    </Panel>
  );
}
