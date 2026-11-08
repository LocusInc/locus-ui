"use client";

import Locus from "@/components/icons/locus";
import { LocusLockIcon } from "@/components/icons/locus-lock";
import { LocusMailIcon } from "@/components/icons/locus-mail";
import { Box, Button, Flex } from "@locus-ui/components";
import { useState } from "react";
import "./logo-animation.css";

export function LogoAnimation() {
  const [paused, setPaused] = useState(false);

  return (
    <Flex
      direction="column"
      align="center"
      className="logo-animation"
      data-paused={paused}
    >
      <Box aria-hidden="true" className="logo-animation-scene">
        <Box className="logo-animation-layer logo-animation-ui">
          <Box className="logo-animation-mark">
            <Locus size={300} className="w-full h-auto" />
          </Box>
        </Box>

        <Box className="logo-animation-layer logo-animation-mail">
          <Box className="logo-animation-mark">
            <LocusMailIcon size={300} className="w-full h-auto" />
          </Box>
        </Box>

        <Box className="logo-animation-layer logo-animation-lock">
          <Box className="logo-animation-mark">
            <LocusLockIcon size={300} className="w-full h-auto" />
          </Box>
        </Box>
      </Box>

      <Button
        variant="clear"
        aria-label={paused ? "Play logo animation" : "Pause logo animation"}
        title={paused ? "Play animation" : "Pause animation"}
        onClick={() => setPaused((value) => !value)}
        className="logo-animation-control h-9 w-9 self-end"
      >
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {paused ? (
            <path d="m8 5 11 7-11 7Z" />
          ) : (
            <>
              <path d="M8 5v14" />
              <path d="M16 5v14" />
            </>
          )}
        </svg>
      </Button>
    </Flex>
  );
}
