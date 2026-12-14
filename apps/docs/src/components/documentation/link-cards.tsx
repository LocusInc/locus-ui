import { Flex, Grid, Panel, Text } from "@locus-ui/components";
import Link from "next/link";
import styles from "./link-cards.module.css";

type DocumentationLink = {
  title: string;
  description: string;
  href: string;
};

export function DocsLinkCards({ links }: { links: DocumentationLink[] }) {
  return (
    <Grid gap="3" mt="4" mb="6" className="grid-cols-1 sm:grid-cols-2">
      {links.map(({ title, description, href }) => (
        <Link key={href} href={href} className={styles.card}>
          <Panel variant="outlined" p="4" radius="lg" className="h-full">
            <Flex direction="column" gap="2">
              <Flex align="center" justify="between" gap="2">
                <Text as="span" className="font-semibold">
                  {title}
                </Text>
                <Text as="span" aria-hidden="true" className="opacity-50">
                  ↗
                </Text>
              </Flex>
              <Text as="span" className="text-sm opacity-70 leading-relaxed">
                {description}
              </Text>
            </Flex>
          </Panel>
        </Link>
      ))}
    </Grid>
  );
}
