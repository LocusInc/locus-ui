"use client";

import { useState } from "react";
import { Callout, CheckMark } from "@locus-ui/components";

export default function SaveCallout() {
  const [saved, setSaved] = useState(false);

  function handleRetry() {
    setSaved(!saved);
  }

  return (
    <Callout.Root
      className="w-full max-w-80"
      severity={saved ? "success" : "error"}
      announcement="polite"
      variant="muted"
      icon={saved ? <CheckMark /> : undefined}
    >
      <Callout.Title>{saved ? "Review saved" : "Couldn’t save your review"}</Callout.Title>
      <Callout.Description>
        {saved
          ? "Your changes are up to date."
          : "Your notes are still here. Check your connection and try saving the review again."}
      </Callout.Description>
      <Callout.Action onClick={handleRetry}>
        {saved ? "Simulate failure" : "Retry"}
      </Callout.Action>
      <Callout.Dismiss />
    </Callout.Root>
  );
}
