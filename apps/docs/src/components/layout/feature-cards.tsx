import { Grid, Panel, Text } from "@locus-ui/components";
import Link from "next/link";
import styles from "./feature-cards.module.css";

type Feature = {
  title: string;
  description: string;
  href: string;
  color: "primary" | "secondary" | "tertiary";
};

export function FeatureCards({ features }: { features: Feature[] }) {
  return (
    <Grid gap="6" columns={{ initial: "1", sm: "3" }} mt="64px">
      {features.map(({ title, description, href, color }) => (
        <Link key={href} href={href} className={`${styles.featureLink} group rounded-xl`}>
          <Panel
            variant="outlined"
            color={color}
            opacity={30}
            p={{ initial: "6", lg: "8" }}
            radius="lg"
            className={`${styles.featurePanel} h-full motion-safe:transition-colors`}
          >
            <Text
              as="h2"
              weight="semibold"
              className="text-lg group-hover:underline group-focus-visible:underline"
            >
              {title}
            </Text>
            <Text mt="4" className="leading-[1.8] opacity-70">
              {description}
            </Text>
          </Panel>
        </Link>
      ))}
    </Grid>
  );
}
