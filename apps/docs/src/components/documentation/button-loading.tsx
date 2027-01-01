"use client";

import { useEffect, useState } from "react";
import { Badge, Button, Flex } from "@locus-ui/components";

export default function SaveButton() {
  const [status, setStatus] = useState("Unsaved");
  const loading = status === "Saving…";

  useEffect(() => {
    if (!loading) {
      return;
    }

    const timer = window.setTimeout(() => setStatus("Saved"), 2000);

    return () => window.clearTimeout(timer);
  }, [loading]);

  return (
    <Flex align="center" gap="3" wrap="wrap">
      <Badge
        role="status"
        variant="muted"
        color={status === "Saved" ? "success" : "secondary"}
        className="min-w-[9ch] justify-center"
      >
        {status}
      </Badge>
      <Button variant="solid" loading={loading} onClick={() => setStatus("Saving…")}>
        Save changes
      </Button>
    </Flex>
  );
}
