import { Flex } from "@locus-ui/components";
import Link from "next/link";
import styles from "./title-links.module.css";

const actionClassName = `${styles.action} button inline-block`;

export function TitleLinks({ mail = false }: { mail?: boolean }) {
  return (
    <Flex gap="4" wrap="wrap" align="center" mt="6">
      <Link
        className={actionClassName}
        href={mail ? "/docs/mail" : "/docs/overview/getting-started"}
        data-variant="solid"
        data-color="primary"
        data-size="lg"
      >
        Get started
      </Link>
      {!mail && (
        <Link
          className={actionClassName}
          href="/components/sandbox"
          data-variant="muted"
          data-color="secondary"
          data-size="lg"
        >
          View the Sandbox
        </Link>
      )}
      <Link
        className="underline underline-offset-[5px]"
        href={`https://github.com/LocusInc/locus-${mail ? "mail" : "ui"}`}
      >
        GitHub
      </Link>
      <Link
        className="underline underline-offset-[5px]"
        href={`https://www.npmjs.com/package/@locus-ui/${mail ? "mail" : "components"}`}
      >
        npm
      </Link>
    </Flex>
  );
}
