"use client";

import SheetActions from "@/components/documentation/context-menu-actions";
import RenameSheet from "@/components/documentation/dialog-rename";
import { ScrollableTable } from "@/components/scrollable-table";
import {
  Accordion,
  Badge,
  Box,
  Button,
  Callout,
  Checkbox,
  CheckBoxGroup,
  CheckMark,
  ChevronDown,
  ChevronRight,
  Code,
  ContextMenu,
  Dialog,
  Dropdown,
  Flex,
  Grid,
  IconButton,
  Input,
  Kbd,
  Link,
  Panel,
  Portal,
  ProgressBar,
  Radio,
  RadioGroup,
  SegmentedControl,
  Select,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Tabs,
  Text,
  TextArea,
  Tooltip,
} from "@locus-ui/components";
import NextLink from "next/link";
import { type ComponentProps, type ReactNode, useState } from "react";

const surfaceVariants = ["solid", "outlined", "muted"] as const;
const controlVariants = [...surfaceVariants, "clear"] as const;
const selectVariants = ["solid", "outlined", "clear"] as const;
const shadowLevels = [undefined, "none", "xs", "sm", "md", "lg", "xl"] as const;
const backdropVariants = ["clear", "shadow", "blurred"] as const;
const separatorVariants = ["solid", "dashed", "dotted"] as const;
const skeletonVariants = ["pulse", "shimmer", "solid"] as const;
const themeColorColumns = [
  ["Primary", "primary"],
  ["Gray", "gray"],
] as const;

type ThemeColorColumn = (typeof themeColorColumns)[number];

function PreviewSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const slug = title.toLowerCase().replaceAll(" ", "-");

  return (
    <section id={slug} className="min-w-0 scroll-mt-20">
      <Text as="h2" mb="2" className="text-xl font-semibold">
        <NextLink
          href={`/docs/components/${slug}`}
          className="hover:underline focus-visible:underline"
        >
          {title}
        </NextLink>
      </Text>

      {children}
    </section>
  );
}

function Variants<T extends string>({
  values,
  children,
}: {
  values: readonly T[];
  children: (variant: T) => ReactNode;
}) {
  return (
    <Grid
      gap="3"
      className="grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))]"
    >
      {values.map((variant) => (
        <Flex key={variant} direction="column" gap="2" className="min-w-0">
          <Text size="sm" className="capitalize">
            {variant}
          </Text>
          {children(variant)}
        </Flex>
      ))}
    </Grid>
  );
}

function RoleSelect({
  variant,
  color,
  ariaLabel,
}: {
  variant: (typeof selectVariants)[number];
  color?: ThemeColorColumn[1];
  ariaLabel: string;
}) {
  return (
    <Select.Root
      variant={variant}
      color={color}
      aria-label={ariaLabel}
      placeholder="Choose a role"
    >
      <Select.Trigger />
      <Select.Content>
        <Select.Group title="Editing">
          <Select.Item value="owner">Owner</Select.Item>
          <Select.Item value="editor">Editor</Select.Item>
        </Select.Group>
        <Select.Separator />
        <Select.Item value="viewer">Viewer</Select.Item>
      </Select.Content>
    </Select.Root>
  );
}

function PortalExample({
  variant,
}: {
  variant: (typeof backdropVariants)[number];
}) {
  const [open, setOpen] = useState(false);

  return (
    <Portal.Root modal open={open} onOpenChange={setOpen}>
      <Portal.Trigger asChild>
        <Button variant="outlined">Open {variant} backdrop</Button>
      </Portal.Trigger>
      <Portal.Backdrop variant={variant} opacity={55} />
      <Portal.Content aria-labelledby={`backdrop-${variant}`}>
        <Panel
          variant="solid"
          radius="lg"
          shadow="lg"
          p={{ initial: "4", sm: "6" }}
          className="w-[min(24rem,calc(100dvw-2rem))]"
        >
          <Flex direction="column" gap="5">
            <Text
              as="h2"
              id={`backdrop-${variant}`}
              size="lg"
              weight="semibold"
            >
              Portal preview
            </Text>
            <Flex direction="column" gap="3">
              {[
                ["Position", "center"],
                ["Backdrop", variant],
              ].map(([label, value]) => (
                <Flex key={label} align="center" justify="between">
                  <Text>{label}</Text>
                  <code className="rounded border border-(--gray-7) bg-(--gray-2) px-2 py-1 text-sm text-(--gray-12)">
                    {value}
                  </code>
                </Flex>
              ))}
            </Flex>
            <Flex justify="end" className="border-t border-(--gray-6) pt-4">
              <Portal.Close asChild>
                <Button variant="solid" px="4">
                  Close
                </Button>
              </Portal.Close>
            </Flex>
          </Flex>
        </Panel>
      </Portal.Content>
    </Portal.Root>
  );
}

function AccordionPreview({
  variant,
}: Pick<ComponentProps<typeof Accordion.Root>, "variant">) {
  const [expanded, setExpanded] = useState("details");

  return (
    <Accordion.Root
      variant={variant}
      value={expanded}
      onValueChange={(value) =>
        setExpanded(typeof value === "string" ? value : "")
      }
    >
      <Accordion.Item value="details">
        <Accordion.Header>Details</Accordion.Header>
        <Accordion.Content>
          <Text p="2">Additional details about the project.</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="notes">
        <Accordion.Header>Notes</Accordion.Header>
        <Accordion.Content>
          <Text p="2">Notes for collaborators.</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
}

function VariantColorMatrix<Variant extends string>({
  caption,
  alignTop = false,
  variants,
  colors = themeColorColumns,
  showDefault = false,
  renderSample,
  extraColumns = [],
  extraRow,
}: {
  caption: string;
  alignTop?: boolean;
  variants: readonly Variant[];
  colors?: readonly ThemeColorColumn[];
  showDefault?: boolean;
  renderSample: (variant: Variant, color?: ThemeColorColumn[1]) => ReactNode;
  extraColumns?: {
    label: string;
    render: (variant: Variant) => ReactNode;
  }[];
  extraRow?: { label: string; content: ReactNode };
}) {
  const colorColumns = showDefault
    ? ([["Default", undefined], ...colors] as const)
    : colors;

  return (
    <ScrollableTable
      caption={caption}
      className="w-max border-separate border-spacing-x-2 border-spacing-y-2 text-left"
    >
      <thead>
        <tr>
          <th scope="col">
            <Text as="span" size="sm" weight="semibold">
              Variant
            </Text>
          </th>
          {colorColumns.map(([label]) => (
            <th key={label} scope="col">
              <Text as="span" size="sm" weight="semibold">
                {label}
              </Text>
            </th>
          ))}
          {extraColumns.map(({ label }) => (
            <th key={label} scope="col">
              <Text as="span" size="sm" weight="semibold">
                {label}
              </Text>
            </th>
          ))}
        </tr>
      </thead>
      <tbody className={alignTop ? "[&>tr>*]:align-top" : undefined}>
        {variants.map((variant) => (
          <tr key={variant}>
            <th scope="row">
              <Text as="span" size="sm" weight="normal" className="capitalize">
                {variant}
              </Text>
            </th>
            {colorColumns.map(([label, color]) => (
              <td key={label}>{renderSample(variant, color)}</td>
            ))}
            {extraColumns.map(({ label, render }) => (
              <td key={label}>{render(variant)}</td>
            ))}
          </tr>
        ))}
        {extraRow && (
          <tr>
            <th scope="row">
              <Text as="span" size="sm" weight="normal">
                {extraRow.label}
              </Text>
            </th>
            <td colSpan={colorColumns.length + extraColumns.length}>
              {extraRow.content}
            </td>
          </tr>
        )}
      </tbody>
    </ScrollableTable>
  );
}

function SwitchPair({
  variant,
  color,
}: {
  variant: (typeof surfaceVariants)[number];
  color?: ThemeColorColumn[1];
}) {
  const label = `${variant} ${color ?? "default"} switch`;

  return (
    <Flex gap="3" align="center">
      <Switch.Root
        variant={variant}
        color={color}
        aria-label={`${label}, initially off`}
      />
      <Switch.Root
        variant={variant}
        color={color}
        defaultChecked
        aria-label={`${label}, initially on`}
      />
    </Flex>
  );
}

const calloutExamples = [
  { severity: undefined, label: "Default", title: "Review tip", description: "Pin a sheet for quick access." },
  { severity: "info", label: "Information", title: "New revision", description: "Revision B is available." },
  { severity: "success", label: "Success", title: "Ready to submit", description: "All checks passed." },
  { severity: "warning", label: "Warning", title: "Limited access", description: "Two sheets are locked." },
] as const;

function CalloutPreview({ variant }: { variant: (typeof controlVariants)[number] }) {
  const [saved, setSaved] = useState(false);

  function handleRetry() {
    setSaved(!saved);
  }

  return (
    <Callout.Root
      variant={variant}
      severity={saved ? "success" : "error"}
      announcement="polite"
    >
      <Callout.Title>{saved ? "Review saved" : "Save failed"}</Callout.Title>
      <Callout.Description>
        {saved ? "Your changes are up to date." : "Try saving your review again."}
      </Callout.Description>
      <Callout.Action onClick={handleRetry}>
        {saved ? "Reset" : "Retry"}
      </Callout.Action>
    </Callout.Root>
  );
}

export function Sandbox() {
  return (
    <Flex direction="column" className="gap-12">
      <PreviewSection title="Accordion">
        <Variants values={controlVariants}>
          {(variant) => <AccordionPreview variant={variant} />}
        </Variants>
      </PreviewSection>

      <PreviewSection title="Badge">
        <VariantColorMatrix
          caption="Badge variants by theme color"
          variants={controlVariants}
          renderSample={(variant, color) => (
            <Badge variant={variant} color={color} className="w-fit">
              Label
            </Badge>
          )}
        />
      </PreviewSection>

      <PreviewSection title="Button">
        <VariantColorMatrix
          caption="Button variants by theme color and special state"
          variants={controlVariants}
          renderSample={(variant, color) => (
            <Button variant={variant} color={color}>
              Continue
            </Button>
          )}
          extraColumns={[
            {
              label: "High contrast",
              render: (variant) => (
                <Button variant={variant} highContrast>
                  Continue
                </Button>
              ),
            },
            {
              label: "Disabled",
              render: (variant) => (
                <Button variant={variant} disabled>
                  Disabled
                </Button>
              ),
            },
          ]}
        />
        <Flex gap="3" wrap="wrap" align="center">
          <Button variant="solid" startIcon={<CheckMark />}>
            Save changes
          </Button>
          <Button variant="outlined" endIcon={<ChevronRight />}>
            Continue
          </Button>
          <Button variant="muted" startIcon={<CheckMark />} endIcon={<ChevronDown />}>
            Approved
          </Button>
        </Flex>
      </PreviewSection>

      <PreviewSection title="Callout">
        <Flex direction="column" gap="3">
          <Grid className="max-lg:hidden! lg:grid-cols-[5rem_repeat(5,minmax(0,1fr))]" gap="2">
            <Text weight="bold">Variant</Text>
            {calloutExamples.map(({ label }) => (
              <Text key={label} weight="bold">{label}</Text>
            ))}
            <Text weight="bold">Error</Text>
          </Grid>
          {controlVariants.map((variant) => (
            <Grid
              key={variant}
              gap="2"
              className="items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[5rem_repeat(5,minmax(0,1fr))]"
            >
              <Text weight="bold" className="capitalize max-lg:col-span-full">{variant}</Text>
              {calloutExamples.map(({ severity, label, title, description }) => (
                <Flex key={label} direction="column" gap="1">
                  <Text weight="semibold" className="lg:sr-only">{label}</Text>
                  <Callout.Root
                    variant={variant}
                    severity={severity}
                    icon={severity === "success" ? <CheckMark /> : undefined}
                  >
                    <Callout.Title>{title}</Callout.Title>
                    <Callout.Description>{description}</Callout.Description>
                    {severity === "warning" && <Callout.Dismiss />}
                  </Callout.Root>
                </Flex>
              ))}
              <Flex direction="column" gap="1">
                <Text weight="semibold" className="lg:sr-only">Error</Text>
                <CalloutPreview variant={variant} />
              </Flex>
            </Grid>
          ))}
        </Flex>
      </PreviewSection>

      <PreviewSection title="Checkbox">
        <VariantColorMatrix
          caption="Checkbox variants by theme color and checked state"
          variants={surfaceVariants}
          renderSample={(variant, color) => (
            <Flex gap="3" align="center">
              <Checkbox.Root
                variant={variant}
                color={color}
                aria-label={`${variant} ${color}, initially unchecked`}
              />
              <Checkbox.Root
                variant={variant}
                color={color}
                defaultChecked
                aria-label={`${variant} ${color}, initially checked`}
              />
            </Flex>
          )}
          extraColumns={[
            {
              label: "Indeterminate",
              render: (variant) => (
                <Checkbox.Root variant={variant} indeterminate>
                  <Checkbox.Indicator
                    aria-label={`${variant} indeterminate example`}
                  />
                </Checkbox.Root>
              ),
            },
            {
              label: "Read-only",
              render: (variant) => (
                <Checkbox.Root
                  variant={variant}
                  readonly
                  defaultChecked
                  aria-label={`${variant} read-only example`}
                />
              ),
            },
            {
              label: "Disabled",
              render: (variant) => (
                <Checkbox.Root variant={variant} disabled>
                  <Checkbox.Indicator
                    aria-label={`${variant} disabled example`}
                  />
                </Checkbox.Root>
              ),
            },
          ]}
        />
      </PreviewSection>

      <PreviewSection title="Checkbox Group">
        <VariantColorMatrix
          caption="Checkbox groups by variant and theme color"
          variants={surfaceVariants}
          renderSample={(variant, color) => (
            <CheckBoxGroup
              variant={variant}
              color={color}
              defaultValue={["read"]}
              aria-label={`${variant} ${color} permissions`}
            >
              <Checkbox value="read">
                <Checkbox.Label>Read</Checkbox.Label>
              </Checkbox>
              <Checkbox value="edit">
                <Checkbox.Label>Edit</Checkbox.Label>
              </Checkbox>
            </CheckBoxGroup>
          )}
        />
      </PreviewSection>

      <PreviewSection title="Code">
        <VariantColorMatrix
          caption="Code variants by theme color"
          variants={controlVariants}
          showDefault
          renderSample={(variant, color) => (
            <Code variant={variant} color={color}>getUser()</Code>
          )}
        />
        <Text mt="3">
          Run <Code variant="muted">npm run dev</Code> to start the local server.
        </Text>
        <Code variant="muted" multiline mt="3" className="max-w-md">
          {'function greet(name) {\n  return "Hello, " + name;\n}'}
        </Code>
      </PreviewSection>

      <PreviewSection title="Context Menu">
        <Variants values={surfaceVariants}>
          {(variant) => (
            <ContextMenu.Root variant={variant}>
              <ContextMenu.Trigger aria-label={variant + " sheet actions"}>
                <Panel variant="outlined" p="4">Right-click here</Panel>
              </ContextMenu.Trigger>
              <ContextMenu.Content>
                <ContextMenu.Item>Rename</ContextMenu.Item>
                <ContextMenu.Item>Duplicate</ContextMenu.Item>
                <ContextMenu.Item disabled>Move</ContextMenu.Item>
                <ContextMenu.Separator />
                <ContextMenu.Item destructive>Remove</ContextMenu.Item>
              </ContextMenu.Content>
            </ContextMenu.Root>
          )}
        </Variants>
        <Flex mt="4">
          <SheetActions />
        </Flex>
      </PreviewSection>

      <PreviewSection title="Dialog">
        <Variants values={surfaceVariants}>
          {(variant) => (
            <Dialog.Root>
              <Dialog.Trigger variant={variant}>Review revision</Dialog.Trigger>
              <Dialog.Content variant={variant}>
                <Dialog.Title>Approve revision B?</Dialog.Title>
                <Dialog.Description>All sheets have passed review.</Dialog.Description>
                <Dialog.Actions>
                  <Dialog.Close variant="clear">Cancel</Dialog.Close>
                  <Dialog.Close variant="solid">Approve</Dialog.Close>
                </Dialog.Actions>
              </Dialog.Content>
            </Dialog.Root>
          )}
        </Variants>
        <Flex gap="3" mt="4" wrap="wrap">
          <RenameSheet />
          <Dialog.Root>
            <Dialog.Trigger variant="outlined">Preview sheets</Dialog.Trigger>
            <Dialog.Content variant="outlined">
              <Dialog.Title>Revision B</Dialog.Title>
              <Dialog.Description>Review the sheets before approving this revision.</Dialog.Description>
              <Dialog.Body tabIndex={0}>
                <Flex direction="column" gap="3">
                  {Array.from({ length: 24 }, (_, index) => (
                    <Flex key={index} direction="column" gap="1">
                      <Text weight="semibold">Sheet A-{101 + index}</Text>
                      <Text>Level {index + 1} floor plan · Updated door clearances</Text>
                    </Flex>
                  ))}
                </Flex>
              </Dialog.Body>
              <Dialog.Actions>
                <Dialog.Close variant="clear">Cancel</Dialog.Close>
                <Dialog.Close variant="solid">Approve</Dialog.Close>
              </Dialog.Actions>
            </Dialog.Content>
          </Dialog.Root>
        </Flex>
      </PreviewSection>

      <PreviewSection title="Dropdown">
        <VariantColorMatrix
          caption="Dropdown variants by theme color"
          variants={surfaceVariants}
          showDefault
          renderSample={(variant, color) => (
            <Dropdown.Root variant={variant}>
              <Dropdown.Trigger asChild>
                <Button
                  variant="outlined"
                  color={color}
                  aria-label={`Actions, ${variant} ${color ?? "default"} dropdown`}
                >
                  Actions
                </Button>
              </Dropdown.Trigger>
              <Dropdown.Content color={color}>
                <Dropdown.Item>Edit</Dropdown.Item>
                <Dropdown.Item>Duplicate</Dropdown.Item>
                <Dropdown.Item disabled>Archive</Dropdown.Item>
                <Dropdown.Separator />
                <Dropdown.Item destructive>Delete</Dropdown.Item>
              </Dropdown.Content>
            </Dropdown.Root>
          )}
        />
      </PreviewSection>

      <PreviewSection title="Icon Button">
        <VariantColorMatrix
          caption="Icon button variants by theme color and state"
          variants={controlVariants}
          renderSample={(variant, color) => (
            <IconButton variant={variant} color={color} label="Confirm">
              <CheckMark />
            </IconButton>
          )}
          extraColumns={[
            {
              label: "Disabled",
              render: (variant) => (
                <IconButton variant={variant} disabled label="Confirm">
                  <CheckMark />
                </IconButton>
              ),
            },
            {
              label: "Loading",
              render: (variant) => (
                <IconButton variant={variant} loading label="Confirm">
                  <CheckMark />
                </IconButton>
              ),
            },
          ]}
        />
      </PreviewSection>

      <PreviewSection title="Input">
        <VariantColorMatrix
          caption="Input variants by theme color and state"
          variants={controlVariants}
          showDefault
          renderSample={(variant, color) => (
            <Input.Root
              variant={variant}
              color={color}
              aria-label={`${variant} ${color ?? "default"} domain`}
              placeholder="example.com"
              className="w-40"
            />
          )}
          extraColumns={[
            {
              label: "Disabled",
              render: (variant) => (
                <Input.Root
                  variant={variant}
                  aria-label={`${variant} disabled domain`}
                  placeholder="Disabled"
                  disabled
                  className="w-40"
                />
              ),
            },
          ]}
        />
      </PreviewSection>

      <PreviewSection title="Kbd">
        <VariantColorMatrix
          caption="Keyboard shortcuts by variant and theme color"
          variants={controlVariants}
          showDefault
          renderSample={(variant, color) => (
            <Kbd variant={variant} color={color}>Shift + Tab</Kbd>
          )}
        />
        <Flex align="center" gap="3" wrap="wrap">
          {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
            <Kbd key={size} size={size} variant="outlined">Enter</Kbd>
          ))}
        </Flex>
      </PreviewSection>

      <PreviewSection title="Link">
        <VariantColorMatrix
          caption="Link variants by theme color and state"
          variants={controlVariants}
          renderSample={(variant, color) => (
            <Link variant={variant} color={color} href="/docs/components/link">
              View docs
            </Link>
          )}
          extraColumns={[
            {
              label: "Disabled",
              render: (variant) => (
                <Link variant={variant} href="/docs/components/link" disabled>
                  View docs
                </Link>
              ),
            },
          ]}
        />
        <Text mt="3">
          Compare <Link variant="clear" href="#button">Button</Link> and{" "}
          <Link variant="clear" href="#link">Link</Link> styles.
        </Text>
      </PreviewSection>

      <PreviewSection title="Panel">
        <VariantColorMatrix
          caption="Panel variants by theme color"
          variants={surfaceVariants}
          renderSample={(variant, color) => (
            <Panel variant={variant} color={color} p="3">
              <Text>Panel content</Text>
            </Panel>
          )}
        />

        <Text as="h3" mt="4" mb="2" weight="semibold">
          <NextLink
            href="/docs/properties/blur"
            className="hover:underline focus-visible:underline"
          >
            Backdrop blur
          </NextLink>
        </Text>
        <Grid
          gap="3"
          p="4"
          className="max-w-2xl grid-cols-1 sm:grid-cols-3 rounded-lg"
          style={{
            background:
              "repeating-linear-gradient(125deg, black 0 12px, rgb(var(--primary)) 12px 24px)",
          }}
        >
          {[0, undefined, 10].map((blur) => (
            <Panel
              key={blur ?? "theme"}
              variant="outlined"
              opacity={60}
              blur={blur}
              p="4"
            >
              <Text weight="semibold">
                {blur === undefined ? "Theme" : `${blur}px`}
              </Text>
              <Text size="sm">60% opacity</Text>
            </Panel>
          ))}
        </Grid>

        <Text as="h3" mt="4" mb="2" weight="semibold">
          <NextLink
            href="/docs/properties/shadow"
            className="hover:underline focus-visible:underline"
          >
            Shadow
          </NextLink>
        </Text>
        <Flex
          gap="4"
          wrap="wrap"
          p="4"
          className="w-fit rounded-lg bg-[rgb(var(--primary))]"
        >
          {shadowLevels.map((shadow) => (
            <Panel
              key={shadow ?? "theme"}
              variant="outlined"
              shadow={shadow}
              p="4"
              className="min-w-20 text-center"
            >
              <Text size="sm" weight="semibold">
                {shadow === undefined
                  ? "Theme"
                  : shadow === "none"
                    ? "None"
                    : shadow.toUpperCase()}
              </Text>
            </Panel>
          ))}
        </Flex>
      </PreviewSection>

      <PreviewSection title="Portal">
        <Variants values={backdropVariants}>
          {(variant) => <PortalExample variant={variant} />}
        </Variants>
      </PreviewSection>

      <PreviewSection title="Progress Bar">
        <VariantColorMatrix
          caption="Progress bar variants by theme color"
          variants={surfaceVariants}
          showDefault
          renderSample={(variant, color) => (
            <ProgressBar.Root
              variant={variant}
              color={color}
              size="xl"
              value={0.6}
              aria-label={`${variant} ${color ?? "default"} upload progress`}
              className="w-48"
            />
          )}
          extraRow={{
            label: "Stacked",
            content: (
              <ProgressBar.Root
                variant="solid"
                size="xl"
                aria-label="Project completion"
                className="w-full"
              >
                <ProgressBar.Fill value={0.5} />
                <ProgressBar.Fill value={0.25} color="secondary" />
              </ProgressBar.Root>
            ),
          }}
        />
      </PreviewSection>

      <PreviewSection title="Radio">
        <VariantColorMatrix
          caption="Radio button variants by theme color"
          variants={surfaceVariants}
          renderSample={(variant, color) => (
            <Flex gap="3" align="center">
              {["First", "Second"].map((option) => (
                <Radio
                  key={option}
                  name={`sample-${variant}-${color}`}
                  value={option}
                  variant={variant}
                  color={color}
                  defaultChecked={option === "First"}
                  aria-label={`${option} ${variant} ${color} option`}
                />
              ))}
            </Flex>
          )}
        />
      </PreviewSection>

      <PreviewSection title="Radio Group">
        <VariantColorMatrix
          caption="Radio groups by variant and theme color"
          variants={surfaceVariants}
          renderSample={(variant, color) => (
            <RadioGroup
              variant={variant}
              color={color}
              defaultValue="weekly"
              aria-label={`${variant} ${color} frequency`}
            >
              <Radio value="daily">
                <Radio.Label>Daily</Radio.Label>
              </Radio>
              <Radio value="weekly">
                <Radio.Label>Weekly</Radio.Label>
              </Radio>
            </RadioGroup>
          )}
        />
      </PreviewSection>

      <PreviewSection title="Segmented Control">
        <VariantColorMatrix
          caption="Segmented controls by variant and theme color"
          variants={controlVariants}
          showDefault
          renderSample={(variant, color) => (
            <SegmentedControl.Root
              variant={variant}
              color={color}
              className="w-full! *:grow"
              aria-label={`${variant} ${color ?? "default"} review status`}
              defaultValue="review"
              size="sm"
            >
              <SegmentedControl.Item value="all" count={12}>
                All
              </SegmentedControl.Item>
              <SegmentedControl.Item value="review" count={3}>
                Needs review
              </SegmentedControl.Item>
              <SegmentedControl.Item value="blocked" count={0} disabled>
                Blocked
              </SegmentedControl.Item>
            </SegmentedControl.Root>
          )}
        />
      </PreviewSection>

      <PreviewSection title="Select">
        <VariantColorMatrix
          caption="Select variants by theme color"
          variants={selectVariants}
          showDefault
          renderSample={(variant, color) => (
            <RoleSelect
              variant={variant}
              color={color}
              ariaLabel={`${variant} ${color ?? "default"} role`}
            />
          )}
        />
      </PreviewSection>

      <PreviewSection title="Separator">
        <VariantColorMatrix
          caption="Horizontal and vertical separator variants by theme color"
          variants={separatorVariants}
          colors={[themeColorColumns[0]]}
          showDefault
          renderSample={(variant, color) => (
            <Flex gap="4" align="center" className="h-6">
              <Box className="w-24">
                <Separator
                  variant={variant}
                  color={color}
                  direction="horizontal"
                  aria-label={`Horizontal ${variant} ${color ?? "default"} separator`}
                />
              </Box>
              <Separator
                variant={variant}
                color={color}
                direction="vertical"
                aria-label={`Vertical ${variant} ${color ?? "default"} separator`}
              />
            </Flex>
          )}
        />
      </PreviewSection>

      <PreviewSection title="Skeleton">
        <Box className="max-w-3xl">
          <Variants values={skeletonVariants}>
            {(variant) => (
              <Panel variant="outlined" p="3" aria-busy="true">
                <Flex direction="column" gap="3">
                  <Flex gap="2" align="center">
                    <Skeleton
                      variant={variant}
                      className="size-10 shrink-0 rounded-full!"
                    />
                    <Flex direction="column" gap="2" className="flex-1">
                      <Skeleton variant={variant} className="h-3 w-4/5" />
                      <Skeleton variant={variant} className="h-2 w-1/2" />
                    </Flex>
                  </Flex>
                  <Skeleton variant={variant} className="h-16 w-full" />
                  <Flex direction="column" gap="2">
                    <Skeleton variant={variant} className="h-2 w-full" />
                    <Skeleton variant={variant} className="h-2 w-2/3" />
                  </Flex>
                </Flex>
              </Panel>
            )}
          </Variants>
        </Box>
      </PreviewSection>

      <PreviewSection title="Slider">
        <VariantColorMatrix
          caption="Slider variants by theme color"
          variants={surfaceVariants}
          showDefault
          renderSample={(variant, color) => (
            <Slider.Root
              aria-label={`${variant} ${color ?? "default"} slider`}
              variant={variant}
              color={color}
              defaultValue={60}
              className="w-32"
            />
          )}
        />
      </PreviewSection>

      <PreviewSection title="Spinner">
        <VariantColorMatrix
          caption="Spinner variants by theme color"
          variants={["lines", "ring"] as const}
          showDefault
          renderSample={(variant, color) => (
            <Spinner variant={variant} color={color} />
          )}
        />
        <Flex align="center" gap="3" wrap="wrap">
          {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
            <Spinner key={size} variant="lines" size={size} />
          ))}
        </Flex>
      </PreviewSection>

      <PreviewSection title="Switch">
        <VariantColorMatrix
          caption="Switch variants by theme color with off and on side by side"
          variants={surfaceVariants}
          showDefault
          renderSample={(variant, color) => (
            <SwitchPair variant={variant} color={color} />
          )}
          extraColumns={[
            {
              label: "Read-only",
              render: (variant) => (
                <Switch.Root
                  variant={variant}
                  readonly
                  defaultChecked
                  aria-label={`${variant} read-only switch`}
                />
              ),
            },
            {
              label: "Disabled",
              render: (variant) => (
                <Switch.Root variant={variant} disabled>
                  <Switch.Indicator aria-label={`${variant} disabled switch`} />
                </Switch.Root>
              ),
            },
          ]}
        />
      </PreviewSection>

      <PreviewSection title="Tabs">
        <VariantColorMatrix
          caption="Tabs by variant and theme color"
          variants={controlVariants}
          showDefault
          renderSample={(variant, color) => (
            <Tabs.Root variant={variant} color={color} className="w-84">
              <Tabs.List aria-label={`${variant} ${color ?? "default"} review`}>
                <Tabs.Trigger value="model">Model</Tabs.Trigger>
                <Tabs.Trigger value="notes" count={3}>
                  Notes
                </Tabs.Trigger>
                <Tabs.Trigger value="archive" disabled>
                  Archive
                </Tabs.Trigger>
              </Tabs.List>
              <Tabs.EndSlot>
                <Dropdown.Root variant="outlined">
                  <Dropdown.Trigger asChild>
                    <Button variant="clear" size="sm" color={color}>
                      More
                    </Button>
                  </Dropdown.Trigger>
                  <Dropdown.Content>
                    <Dropdown.Item>Share review</Dropdown.Item>
                    <Dropdown.Item>Export notes</Dropdown.Item>
                  </Dropdown.Content>
                </Dropdown.Root>
              </Tabs.EndSlot>
              <Tabs.Separator />
              <Tabs.Content value="model">Revision B</Tabs.Content>
              <Tabs.Content value="notes">3 open notes</Tabs.Content>
              <Tabs.Content value="archive">Earlier revisions</Tabs.Content>
            </Tabs.Root>
          )}
        />
      </PreviewSection>

      <PreviewSection title="Text">
        <Flex direction="column" gap="2">
          <Text size="xl" weight="bold">
            Project heading
          </Text>
          <Text size="md">Body text for a project description.</Text>
          <Flex gap="3" wrap="wrap">
            <Text size="sm" color="primary">
              Primary
            </Text>
            <Text size="sm" color="secondary">
              Secondary
            </Text>
            <Text size="sm" color="tertiary">
              Tertiary
            </Text>
          </Flex>
          <Text size="sm" disabled>
            Disabled text
          </Text>
        </Flex>
      </PreviewSection>

      <PreviewSection title="TextArea">
        <VariantColorMatrix
          caption="TextArea variants by theme color and state"
          alignTop
          variants={controlVariants}
          showDefault
          renderSample={(variant, color) => (
            <TextArea.Root
              variant={variant}
              color={color}
              aria-label={`${variant} ${color ?? "default"} note`}
              placeholder="Review notes"
              className="w-40"
              rows={2}
            />
          )}
          extraColumns={[
            {
              label: "Disabled",
              render: (variant) => (
                <TextArea.Root
                  variant={variant}
                  aria-label={`${variant} disabled note`}
                  placeholder="Disabled"
                  rows={2}
                  disabled
                  className="w-40"
                />
              ),
            },
          ]}
        />
      </PreviewSection>

      <PreviewSection title="Tooltip">
        <VariantColorMatrix
          caption="Tooltip variants by theme color"
          variants={surfaceVariants}
          colors={[themeColorColumns[0]]}
          showDefault
          renderSample={(variant, color) => (
            <Tooltip.Root side="top" openOnHover openOnClick={false}>
              <Tooltip.Trigger asChild>
                <Button
                  variant="outlined"
                  aria-label={`Project settings, ${variant} ${color ?? "default"} tooltip`}
                >
                  Project settings
                </Button>
              </Tooltip.Trigger>
              <Tooltip.Content variant={variant} color={color}>
                Project settings are visible to collaborators.
              </Tooltip.Content>
            </Tooltip.Root>
          )}
        />
      </PreviewSection>
    </Flex>
  );
}
