import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Accordion,
  AspectRatio,
  Badge,
  Checkbox,
  Button,
  CheckMark,
  ChevronDown,
  ChevronRight,
  ContextMenu,
  Dropdown,
  Flex,
  IconButton,
  Input,
  Kbd,
  ProgressBar,
  SegmentedControl,
  Select,
  Spinner,
  Tabs,
  TextArea,
  Text,
  Theme,
  Tooltip,
} from "@locus-ui/components";

function AspectRatios() {
  const image = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120">' +
    '<rect width="240" height="120" fill="teal"/><circle cx="60" cy="60" r="40" fill="gold"/></svg>',
  );

  return (
    <>
      <AspectRatio ratio={{ initial: 1, xs: "4/3", sm: 1.5, md: "16/9", lg: 2, xl: "3/1" }}>
        <Flex align="center" justify="center">
          <Text>Responsive</Text>
        </Flex>
      </AspectRatio>
      <Flex wrap="wrap" gap="2">
        {[undefined, "contain", "fill", "none", "scale-down"].map((fit) => (
          <AspectRatio key={fit ?? "cover"} fit={fit} style={{ width: 100 }} radius="md">
            <img src={image} alt="Sun" />
          </AspectRatio>
        ))}
        <AspectRatio ratio={2} position="left top" style={{ width: 100 }}>
          <video poster={image} aria-label="Preview" />
        </AspectRatio>
      </Flex>
    </>
  );
}

function ProgressBars() {
  const downloaded = { value: 0.3 };
  const queued = { value: 0.2, decorative: true };

  return (
    <Flex direction="column" gap="3">
      {[
        { name: "Download", fills: [downloaded, queued] },
        { name: "Combined", value: 0.9, fills: [downloaded, { value: 0.2 }] },
        { name: "Queued", value: 0.5, fills: [{ value: 0.3, decorative: true }, queued] },
        { name: "Unknown", value: null, fills: [downloaded, queued] },
        { name: "Scaled", fills: [{ value: 0.8 }, { value: 0.8, decorative: true }] },
        { name: "Full", fills: [{ value: 0.75 }, { value: 0.75 }] },
        { name: "Single", value: 0.7 },
        { name: "Empty" },
      ].map(({ name, value, fills }) => (
        <ProgressBar.Root
          key={name}
          aria-label={name}
          variant="solid"
          value={value}
          getValueText={(fraction) => `${fraction * 10} of 10 files`}
        >
          {fills?.map((fill, index) => (
            <ProgressBar.Fill key={index} {...fill} color={index === 0 ? "success" : "warning"} />
          ))}
        </ProgressBar.Root>
      ))}
    </Flex>
  );
}

function AccordionSlots({ variant }) {
  const [attempts, setAttempts] = useState(0);

  return (
    <Accordion.Root variant={variant} multiple>
      <Accordion.Item value="first" open>
        <Accordion.Header
          startSlot={<Checkbox.Root variant="outlined" aria-label="Select season 1" />}
          endSlot={<Badge variant="muted" color="success">Downloaded</Badge>}
        >
          Season 1
        </Accordion.Header>
        <Accordion.Content>10 episodes</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="second">
        <Accordion.Header
          endSlot={
            <Flex align="center" wrap="wrap" gap="2">
              <Badge variant="muted">Pending</Badge>
              <Button variant="outlined" size="sm" onClick={() => setAttempts(attempts + 1)}>
                Retry {attempts}
              </Button>
            </Flex>
          }
        >
          Season 2 with bonus episodes
        </Accordion.Header>
        <Accordion.Content>8 episodes</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="third">
        <Accordion.Header disabled startSlot={<Checkbox.Root aria-label="Select season 3" />}>
          Season 3
        </Accordion.Header>
        <Accordion.Content>Unavailable</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="fourth">
        <Accordion.Header>Season 4</Accordion.Header>
        <Accordion.Content>Coming soon</Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
}

function Spinners() {
  return (
    <>
      {["lines", "ring"].map((variant) => (
        <Flex key={variant} as="section" className="actions" align="center">
          {["xs", "sm", "md", "lg", "xl", "48px"].map((size) => (
            <Spinner key={size} variant={variant} size={size} color="primary" />
          ))}
        </Flex>
      ))}
      <Flex align="center" gap="3">
        <Spinner />
        <Spinner variant="ring" label="Loading documents" />
        <Button variant="solid" loading>Saving</Button>
        <Button variant="outlined">Cancel</Button>
      </Flex>
    </>
  );
}

function Keycaps() {
  return (
    <>
      <Flex as="section" align="center" className="actions" aria-label="Variants">
        {["solid", "outlined", "muted", "clear"].map((variant) => (
          <Kbd key={variant} variant={variant}>Enter</Kbd>
        ))}
        <Text as="span"><Kbd>Native</Kbd></Text>
      </Flex>
      <Flex as="section" align="center" className="actions" aria-label="Sizes">
        {["xs", "sm", "md", "lg", "xl"].map((size) => (
          <Kbd key={size} variant="outlined" size={size}>Tab</Kbd>
        ))}
      </Flex>
      <Flex as="section" align="center" className="actions" aria-label="Colors">
        {["primary", "secondary", "success", "danger"].map((color) => (
          <Kbd key={color} variant="solid" color={color}>Esc</Kbd>
        ))}
      </Flex>
      <Text>
        Press <Kbd variant="outlined">Shift + Tab</Kbd> to go back.
      </Text>
      <Input.Root
        aria-label="Search"
        placeholder="Search"
        variant="outlined"
        endSlot={
          <Input.Slot variant="clear" px="2">
            <Kbd size="sm" variant="muted" aria-label="Command K">⌘K</Kbd>
          </Input.Slot>
        }
      />
    </>
  );
}

function ButtonIcons() {
  const [loading, setLoading] = useState(false);

  return (
    <>
      <section className="actions" aria-label="Sizes">
        {["xs", "sm", "md", "lg", "xl"].map((size) => (
          <Button key={size} variant="outlined" size={size} startIcon={<CheckMark />}>
            {size.toUpperCase()}
          </Button>
        ))}
      </section>
      <section className="actions" aria-label="Actions">
        <Button variant="solid" endIcon={<ChevronRight />}>Continue</Button>
        <Button
          variant="muted"
          startIcon={<CheckMark aria-label="Check mark" />}
          endIcon={<ChevronDown />}
          loading={loading}
          onClick={() => setLoading(true)}
        >
          Approved
        </Button>
        <Button variant="clear" loading startIcon={<CheckMark />}>Save</Button>
      </section>
      <section className="actions" aria-label="Layout">
        <Button
          variant="outlined"
          dir="rtl"
          style={{ width: 136 }}
          startIcon={<CheckMark />}
          endIcon={<ChevronDown />}
        >
          Review changes
        </Button>
        <Button endIcon={<ChevronRight width={13} height={13} />}>Native</Button>
      </section>
    </>
  );
}

function IconButtons() {
  const [approved, setApproved] = useState(false);

  return (
    <>
      <section className="actions" aria-label="Sizes">
        {["xs", "sm", "md", "lg", "xl"].map((size) => (
          <IconButton key={size} size={size} variant="outlined" label="Next">
            <ChevronRight />
          </IconButton>
        ))}
      </section>
      <section className="actions" aria-label="Variants">
        {["solid", "outlined", "muted", "clear"].map((variant) => (
          <IconButton key={variant} variant={variant} label="Confirm">
            <CheckMark />
          </IconButton>
        ))}
      </section>
      <section className="actions" aria-label="States">
        <IconButton variant="solid" label="Saving" loading>
          <CheckMark />
        </IconButton>
        <IconButton variant="solid" label="Unavailable" disabled>
          <CheckMark />
        </IconButton>
        <IconButton variant="solid" label="Read only" readonly>
          <CheckMark />
        </IconButton>
        <Text as="span" id="label">Approve</Text>
        <IconButton
          labelledBy="label"
          aria-pressed={approved}
          onClick={() => setApproved(!approved)}
        >
          <CheckMark width={20} height={20} aria-label="Decorative" />
        </IconButton>
      </section>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <IconButton variant="muted" label="Next page">
            <ChevronRight />
          </IconButton>
        </Tooltip.Trigger>
        <Tooltip.Content variant="outlined">Go to page 2</Tooltip.Content>
      </Tooltip.Root>
    </>
  );
}

function ProjectSelect(props) {
  return (
    <Select.Root aria-label="Project" placeholder="Choose project" {...props}>
      <Select.Trigger />
      <Select.Content>
        <Select.Item value="library">Library</Select.Item>
        <Select.Item value="website">Website</Select.Item>
        <Select.Item value="archive" disabled>Archive</Select.Item>
      </Select.Content>
    </Select.Root>
  );
}

function Actions({ kind, size, variant }) {
  const Menu = kind === "dropdown" ? Dropdown : ContextMenu;

  return (
    <Menu.Root variant={variant} size={size}>
      {kind === "dropdown" ? (
        <Dropdown.Trigger asChild>
          <Button variant={variant} size={size}>Actions</Button>
        </Dropdown.Trigger>
      ) : (
        <ContextMenu.Trigger aria-label="Project">Project</ContextMenu.Trigger>
      )}
      <Menu.Content>
        <Menu.Item>Rename</Menu.Item>
        <Menu.Item disabled>Duplicate</Menu.Item>
        <Menu.Separator />
        <Menu.Item destructive>Remove</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  );
}

function Controls({ size, variant, responsive = false }) {
  const props = { size, variant };
  const selectVariant = variant === "muted" ? "outlined" : variant;

  return (
    <div className="controls">
      <div className="fields">
        <Button {...props}>Save</Button>
        <Input.Root
          {...props}
          aria-label="Search"
          placeholder="Search"
          endSlot={variant && (
            <Input.Slot px="2">
              <kbd>⌘K</kbd>
            </Input.Slot>
          )}
        />
        <ProjectSelect
          size={size}
          variant={selectVariant}
          className="wide"
          defaultValue="library"
        />
        <SegmentedControl.Root
          {...props}
          aria-label="Status"
          defaultValue="all"
          layout={responsive ? "equal" : "content"}
          wrap="wrap"
        >
          <SegmentedControl.Item value="all">All</SegmentedControl.Item>
          <SegmentedControl.Item value="open">
            {responsive ? "Needs review" : "Open"}
          </SegmentedControl.Item>
          <SegmentedControl.Item value="done" disabled>Done</SegmentedControl.Item>
        </SegmentedControl.Root>
      </div>

      <div className="panels">
        <TextArea.Root {...props} aria-label="Notes" rows={2} defaultValue="Project notes" />
        <Tabs.Root {...props}>
          <Tabs.List aria-label="Project view">
            <Tabs.Trigger value="list">List</Tabs.Trigger>
            <Tabs.Trigger value="board">Board</Tabs.Trigger>
            <Tabs.Trigger value="files" disabled>Files</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="list">All projects</Tabs.Content>
          <Tabs.Content value="board">Board view</Tabs.Content>
          <Tabs.Content value="files">Attachments</Tabs.Content>
        </Tabs.Root>
        <Accordion.Root {...props}>
          <Accordion.Item value="details" open>
            <Accordion.Header>Details</Accordion.Header>
            <Accordion.Content>Shared workspace</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="history">
            <Accordion.Header>History</Accordion.Header>
            <Accordion.Content>Recent edits</Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      </div>
    </div>
  );
}

function Responsive() {
  return (
    <>
      <div className="actions">
        <Button variant="outlined">Focus</Button>
        <Button variant="muted">Hover</Button>
        <Button variant="solid" disabled>Disabled</Button>
        <Button variant="solid" loading>Saving</Button>
      </div>
      <Controls responsive variant="outlined" size="md" />
    </>
  );
}

function Example({ kind, size, variant }) {
  if (kind === "aspect-ratio") {
    return <AspectRatios />;
  }

  if (kind === "progress") {
    return <ProgressBars />;
  }

  if (kind === "accordion-slots") {
    return <AccordionSlots variant={variant} />;
  }

  if (kind === "spinner") {
    return <Spinners />;
  }

  if (kind === "kbd") {
    return <Keycaps />;
  }

  if (kind === "button-icons") {
    return <ButtonIcons />;
  }

  if (kind === "icon-button") {
    return <IconButtons />;
  }

  if (kind === "responsive") {
    return <Responsive />;
  }

  if (kind === "select") {
    return <ProjectSelect size={size} variant={variant} className="wide" />;
  }

  if (kind === "dropdown" || kind === "context-menu") {
    return <Actions kind={kind} size={size} variant={variant} />;
  }

  const sizes = kind === "sizes";
  const rows = sizes
    ? ["xs", "sm", "md", "lg", "xl"]
    : ["solid", "outlined", "muted", "clear", "unstyled"];

  return rows.map((row) => (
    <section key={row}>
      <h2>{row === "muted" ? "Muted (Select uses outlined)" : row}</h2>
      <Controls
        size={sizes ? row : "md"}
        variant={sizes ? "solid" : row === "unstyled" ? undefined : row}
      />
    </section>
  ));
}

const { appearance, radius, ...example } = window.fixture;

createRoot(document.getElementById("root")).render(
  <Theme appearance={appearance} radius={radius}>
    <main>
      <Example {...example} />
    </main>
  </Theme>,
);
