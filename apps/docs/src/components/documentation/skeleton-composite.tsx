"use client";

import { useState } from "react";
import {
  Badge,
  Box,
  Button,
  Checkbox,
  Flex,
  Input,
  Panel,
  Skeleton,
  Switch,
  Text,
} from "@locus-ui/components";

export default function CompositeSkeletonExample() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("alex@example.com");
  const [weekly, setWeekly] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleEmailChange(event: React.ChangeEvent<HTMLInputElement>) {
    setEmail(event.currentTarget.value);
    setSaved(false);
  }

  function handleWeeklyChange(checked: boolean) {
    setWeekly(checked);
    setSaved(false);
  }

  return (
    <Flex direction="column" gap="4" className="w-full max-w-sm">
      <Switch.Root
        variant="outlined"
        checked={loading}
        onCheckedChange={setLoading}
      >
        <Switch.Label>Show loading state</Switch.Label>
      </Switch.Root>
      <Panel variant="outlined" p="4" aria-busy={loading}>
        <Skeleton loading={loading} variant="shimmer" composite>
          <Flex direction="column" gap="4">
            <Flex align="center" gap="3">
              <Box
                data-skeleton="block"
                className="flex size-10 items-center justify-center rounded-full! bg-slate-600 text-white"
              >
                AJ
              </Box>
              <Text weight="semibold">Alex Jones</Text>
              <Badge variant="muted">Member</Badge>
            </Flex>
            <Text>
              Choose where to receive project updates and your weekly summary.
            </Text>
            <Input.Root
              variant="outlined"
              type="email"
              value={email}
              onChange={handleEmailChange}
            >
              <Input.Label>Email</Input.Label>
            </Input.Root>
            <Checkbox.Root
              variant="outlined"
              checked={weekly}
              onCheckedChange={handleWeeklyChange}
            >
              <Checkbox.Label>Send weekly summaries</Checkbox.Label>
            </Checkbox.Root>
            <Flex gap="3" align="center">
              <Button variant="solid" onClick={() => setSaved(true)}>
                Save preferences
              </Button>
              <Text as="span" role="status">
                {saved && "Saved"}
              </Text>
            </Flex>
          </Flex>
        </Skeleton>
      </Panel>
    </Flex>
  );
}
