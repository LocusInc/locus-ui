"use client";

import { Box, Button, Flex, Grid, Input, Panel, Separator, Text } from "@locus-ui/components";
import { useState } from "react";

export function MailShowcase() {
  const [name, setName] = useState("Wally");
  const [message, setMessage] = useState(
    "A new idea starts here. We're glad you're building with us.",
  );
  const [dark, setDark] = useState(true);
  const textColor = dark ? "#f5f5f5" : "#242424";
  const mutedColor = dark ? "#c4c4c8" : "#525252";

  return (
    <Panel variant="outlined" opacity={45} radius="lg" className="min-w-0 overflow-hidden">
      <Flex
        p="4"
        gap="4"
        justify="between"
        align="center"
        wrap="wrap"
      >
        <Text size="sm" weight="semibold" className="font-mono">welcome.email.tsx</Text>

        <Button
          variant="clear"
          className="inline-flex h-9 w-9 items-center justify-center"
          aria-label={`Switch email preview to ${dark ? "light" : "dark"} mode`}
          title={`Switch to ${dark ? "light" : "dark"} mode`}
          onClick={() => setDark((current) => !current)}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {dark ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </>
            ) : (
              <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
            )}
          </svg>
        </Button>
      </Flex>
      <Separator variant="solid" decorative />
      <Grid
        p="4"
        gap="4"
        className="grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))]"
      >
        <Input.Root
          variant="outlined"
          className="w-full"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={60}
        >
          <Input.Label>Name</Input.Label>
        </Input.Root>
        <Input.Root
          variant="outlined"
          className="w-full"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={240}
        >
          <Input.Label>Message</Input.Label>
        </Input.Root>
      </Grid>
      <Box p="4" className="bg-black/10">
        <Box
          p="6"
          radius="lg"
          className="mx-auto min-h-65 max-w-150"
          style={{ backgroundColor: dark ? "#242429" : "#faf9f6" }}
        >
          <Text
            style={{ color: mutedColor }}
            className="text-xs uppercase tracking-widest"
          >
            LOCUS / WELCOME
          </Text>
          <Text
            as="h2"
            style={{ color: textColor }}
            mt="6"
            weight="semibold"
            className="text-3xl wrap-break-word"
          >
            Welcome, {name || "friend"}.
          </Text>
          {message.trim() && (
            <Text style={{ color: textColor }} mt="4" className="wrap-anywhere">
              {message}
            </Text>
          )}
          <Box
            mt="6"
            className="border-t pt-4"
            style={{ borderColor: dark ? "#45454b" : "#deddd9" }}
          >
            <Text style={{ color: mutedColor }} className="text-sm">
              Made with React. Ready for your inbox.
            </Text>
          </Box>
        </Box>
      </Box>
    </Panel>
  );
}
