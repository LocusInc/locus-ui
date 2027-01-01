"use client";

import { Flex } from "@locus-ui/components";
import {
  useId,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { CodeBox } from "./code-box";

export const PreviewBox = ({
  title,
  column = false,
  featured = false,
  px = "8",
  code,
  styles,
  children,
}: {
  title?: string;
  column?: boolean;
  featured?: boolean;
  px?: ComponentProps<typeof Flex>["px"];
  code?: string;
  styles?: string;
  children: ReactNode;
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const sources = [
    {
      title: title ?? "index.tsx",
      language: "typescript",
      code,
    },
    ...(styles !== undefined ? [{ title: "styles.css", language: "css", code: styles }] : []),
  ];
  const hasTabs = sources.length > 1;
  const selectedTab = activeTab < sources.length ? activeTab : 0;
  const selectedSource = sources[selectedTab];

  function handleTabKey(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next: number;

    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % sources.length;
        break;
      case "ArrowLeft":
        next = (index - 1 + sources.length) % sources.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = sources.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveTab(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="docs-preview my-2">
      <Flex
        px={px}
        py="6"
        gap="4"
        wrap="wrap"
        align="center"
        justify="center"
        direction={column ? "column" : "row"}
        className={`docs-preview-content${featured ? " docs-preview-featured" : ""}`}
      >
        {children}
      </Flex>
      {code !== undefined && (
        <div className="docs-preview-source">
          {hasTabs && (
            <div
              className="docs-preview-tabs"
              role="tablist"
              aria-label="Example source"
            >
              {sources.map((source, index) => (
                <button
                  key={index}
                  ref={(element) => {
                    tabs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${index}`}
                  aria-selected={selectedTab === index}
                  aria-controls={`${id}-panel`}
                  tabIndex={selectedTab === index ? 0 : -1}
                  onClick={() => setActiveTab(index)}
                  onKeyDown={(event) => handleTabKey(event, index)}
                >
                  {source.title}
                </button>
              ))}
            </div>
          )}
          <div
            id={hasTabs ? `${id}-panel` : undefined}
            role={hasTabs ? "tabpanel" : undefined}
            aria-labelledby={hasTabs ? `${id}-tab-${selectedTab}` : undefined}
          >
            <CodeBox
              key={selectedTab}
              title={hasTabs ? selectedSource.title : title}
              language={selectedSource.language}
              embedded
            >
              {selectedSource.code ?? ""}
            </CodeBox>
          </div>
        </div>
      )}
    </div>
  );
};
