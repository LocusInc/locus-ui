"use client";

import { Box, Button, Checkbox, Flex, Input, Panel, Text } from "@locus-ui/components";
import { useRef, useState } from "react";

export function SignInPreview() {
  const password = useRef<HTMLInputElement>(null);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <Panel variant="outlined" opacity={45} p="6" radius="lg" className="min-w-0">
      <form
        autoComplete="off"
        onSubmit={(event) => {
          event.preventDefault();

          if (password.current) {
            password.current.value = "";
          }

          setMessage(
            remember
              ? "Demo sign-in complete. Remember me was selected."
              : "Demo sign-in complete.",
          );
        }}
      >
        <Flex direction="column" gap="5">
          <Text as="h2" size="lg" weight="semibold">
            Sign In
          </Text>

          <Input.Root variant="outlined" required className="w-full">
            <Input.Label>Username</Input.Label>
          </Input.Root>

          <Input.Root
            variant="outlined"
            ref={password}
            type="password"
            required
            className="w-full"
          >
            <Input.Label>Password</Input.Label>
          </Input.Root>

          <Flex align="center" justify="between" gap="2" wrap="wrap">
            <Checkbox.Root
              variant="outlined"
              checked={remember}
              onCheckedChange={setRemember}
            >
              <Checkbox.Label>Remember me</Checkbox.Label>
            </Checkbox.Root>
            <Button
              type="button"
              variant="clear"
              onClick={() => setMessage("Password reset is simulated in this demo.")}
            >
              Forgot password?
            </Button>
          </Flex>

          <Flex align="center" justify="end" gap="3" wrap="wrap">
            <Button
              type="button"
              variant="outlined"
              onClick={() => setMessage("Account creation is simulated in this demo.")}
            >
              Create account
            </Button>
            <Button type="submit" variant="solid">
              Sign in
            </Button>
          </Flex>
        </Flex>
        <Box role="status">
          {message && <Text mt="3" className="text-sm">{message}</Text>}
        </Box>
      </form>
    </Panel>
  );
}
