import { Flex } from "@locus-ui/components";
import Link from "next/link";

export function TitleLinks({ mail = false }: { mail?: boolean }) {
  return (
    <Flex gap="4" wrap="wrap" align="center" mt="6">
      <Link
        className="site-cta"
        href={mail ? "/docs/mail" : "/docs/overview/getting-started"}
      >
        Get started <span aria-hidden="true">↗</span>
      </Link>
      <Link
        className="site-text-link"
        href={`https://github.com/LocusInc/locus-${mail ? "mail" : "ui"}`}
      >
        GitHub
      </Link>
      <Link
        className="site-text-link"
        href={`https://www.npmjs.com/package/@locus-ui/${mail ? "mail" : "components"}`}
      >
        npm
      </Link>
    </Flex>
  );
}
