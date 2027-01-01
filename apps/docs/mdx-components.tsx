import { Text } from "@locus-ui/components";
import type { MDXComponents } from "mdx/types";
import type { ReactElement, ReactNode } from "react";
import { DocsPageTitle } from "./src/components/documentation/docs-page-title";
import { CodeBox } from "./src/components/markdown/code-box";
import { PreviewBox } from "./src/components/markdown/preview-box";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    PreviewBox,
    pre: ({ children }) => {
      const code = children as ReactElement<{
        children: string;
        className?: string;
        "data-no-header"?: boolean;
      }>;
      const language =
        code.props.className?.replace("language-", "") ?? "plaintext";
      const aliases: Record<string, string> = {
        tsx: "typescript",
        ts: "typescript",
        jsx: "javascript",
        js: "javascript",
        sh: "bash",
      };

      return (
        <CodeBox
          title={
            code.props["data-no-header"]
              ? undefined
              : language === "bash" || language === "sh"
                ? "Terminal"
                : "Code"
          }
          language={aliases[language] ?? language}
          className="my-2"
        >
          {code.props.children}
        </CodeBox>
      );
    },
    h1: (props) => (
      <DocsPageTitle id={slugify(props.children)} tabIndex={-1} {...props} />
    ),
    h2: (props) => (
      <Text
        as="h2"
        tabIndex={-1}
        id={slugify(props.children)}
        mt="8"
        mb="4"
        className="text-3xl font-semibold"
        {...props}
      />
    ),
    h3: (props) => (
      <Text
        as="h3"
        tabIndex={-1}
        id={slugify(props.children)}
        mt="8"
        mb="4"
        className="text-xl font-semibold"
        {...props}
      />
    ),
    h4: (props) => (
      <Text
        as="h4"
        id={slugify(props.children)}
        mt="6"
        mb="3"
        className="text-lg font-semibold"
        {...props}
      />
    ),
    p: (props) => <Text as="p" className="my-4 leading-7" {...props} />,
    code: (props) => (
      <code
        className="rounded bg-(--gray-3) px-1 py-0.5 text-[0.875em] text-(--gray-12) [font-family:ui-monospace,monospace]"
        {...props}
      />
    ),
    ...components,
  };
}

function slugify(children: ReactNode): string {
  const text = typeof children === "string" ? children : "";

  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
