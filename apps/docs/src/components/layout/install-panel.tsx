import { CodeBox } from "@/components/markdown/code-box";
import { Panel, Separator, Text } from "@locus-ui/components";

export function InstallPanel({
  title = "Install",
  command,
}: {
  title?: string;
  command: string;
}) {
  return (
    <Panel variant="outlined" opacity={45} radius="lg" mt="6" className="min-w-0 overflow-hidden">
      <Text size="sm" weight="semibold" px="4" py="2">
        {title}
      </Text>
      <Separator variant="solid" decorative />
      <CodeBox title={title} language="bash" embedded themedCopyButton>
        {command}
      </CodeBox>
    </Panel>
  );
}
