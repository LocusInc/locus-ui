"use client";

import { Box, Button, Flex, Input, Text } from "@locus-ui/components";
import { useState } from "react";

export function MailShowcase() {
  const [name, setName] = useState("Wally");
  const [dark, setDark] = useState(true);
  const textColor = dark ? "#f5f5f5" : "#242424";
  const mutedColor = dark ? "#c4c4c8" : "#525252";

  return (
    <Box className="site-demo overflow-hidden">
      <Flex
        p="4"
        gap="4"
        justify="between"
        align="center"
        wrap="wrap"
        className="border-b border-[rgb(var(--surface-1))]"
      >
        <Text className="text-sm font-mono">welcome.email.tsx</Text>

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
      <Box p="4">
        <Input.Root
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={60}
        >
          <Input.Label>Preview firstName</Input.Label>
        </Input.Root>
      </Box>
      <Box p="4" className="bg-black/10">
        <Box
          p="6"
          className="mail-example max-w-150"
          style={{ backgroundColor: dark ? "#242429" : "#faf9f6" }}
        >
          <Text
            color={mutedColor}
            className="text-xs uppercase tracking-widest"
          >
            LOCUS / WELCOME
          </Text>
          <Text
            as="h2"
            color={textColor}
            mt="6"
            className="text-3xl font-semibold wrap-break-word"
          >
            Welcome, {name || "friend"}.
          </Text>
          <Text color={textColor} mt="4">
            A new idea starts here. We&apos;re glad you&apos;re building with us.
          </Text>
          <Box
            mt="6"
            className="border-t pt-4"
            style={{ borderColor: dark ? "#45454b" : "#deddd9" }}
          >
            <Text color={mutedColor} className="text-sm">
              Made with React. Ready for your inbox.
            </Text>
          </Box>
        </Box>
      </Box>

      <Text p="4" className="site-muted text-xs">
        Interactive template illustration. Run the CLI for the full editor, HTML
        export, and test sending.
      </Text>
    </Box>
  );
}
