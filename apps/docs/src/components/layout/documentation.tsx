"use client";

import { TableOfContents } from "@/components/documentation/table-of-contents";
import { Button, Flex, Portal, Separator, Text } from "@locus-ui/components";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./documentation.module.css";
import layoutStyles from "./site-layout.module.css";

type DocsLayoutProps = React.PropsWithChildren & {};

const DocsLayout = ({ children }: DocsLayoutProps) => {
  const pathname = usePathname();
  const isIndex = pathname === "/docs";
  const isMail =
    pathname === "/docs/mail" || pathname.startsWith("/docs/mail/");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeRef = useRef<HTMLButtonElement>(null);
  const focusDesktopNav = useRef(false);
  const destination = useRef<string | null>(null);

  useEffect(() => {
    if (!sidebarOpen) {
      return;
    }

    // Match the md breakpoint used by the desktop navigation.
    const desktop = window.matchMedia("(min-width: 48rem)");

    function closeOnDesktop() {
      if (desktop.matches) {
        focusDesktopNav.current = true;
        setSidebarOpen(false);
      }
    }

    desktop.addEventListener("change", closeOnDesktop);

    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [sidebarOpen]);

  useEffect(() => {
    // Wait for the destination and for Portal to restore focus on dismissal.
    if (sidebarOpen) {
      return;
    }

    if (focusDesktopNav.current) {
      focusDesktopNav.current = false;
      const nav = document.getElementById("desktop-docs-nav");
      const link =
        nav?.querySelector<HTMLAnchorElement>('a[aria-current="page"]') ??
        nav?.querySelector("a");

      link?.focus();
    } else if (destination.current === pathname) {
      destination.current = null;
      const content = document.getElementById("main-content");

      content?.focus({ preventScroll: true });
      content?.scrollIntoView({ block: "start" });
    }
  }, [pathname, sidebarOpen]);

  function handleNavigate(path: string) {
    destination.current = path;
    setSidebarOpen(false);
  }

  const onNavigate = sidebarOpen ? handleNavigate : undefined;
  const sidebar = (
    <>
      <SideBarLinks
        title="Documentation"
        components={packages}
        onNavigate={onNavigate}
      />
      {isMail ? (
        <SideBarLinks
          title="Locus Mail"
          components={mail}
          onNavigate={onNavigate}
        />
      ) : !isIndex ? (
        <>
          <SideBarLinks
            title="Overview"
            components={overview}
            onNavigate={onNavigate}
          />
          <SideBarLinks
            title="Layout"
            components={layout}
            onNavigate={onNavigate}
          />
          <SideBarLinks
            title="Components"
            components={components}
            onNavigate={onNavigate}
          />
          <SideBarLinks
            title="Properties"
            components={properties}
            onNavigate={onNavigate}
          />
        </>
      ) : null}
    </>
  );

  return (
    <Flex direction="column">
      <Flex
        gap="4"
        pt="8"
        className={`${layoutStyles.container} relative flex-1`}
      >
        {/* Mobile sidebar via Portal */}
        <Portal.Root modal open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <Portal.Trigger asChild>
            <button
              aria-label="Open sidebar"
              className="md:hidden fixed bottom-4 left-4 z-50 p-2 rounded-lg bg-(--gray-3) border border-(--gray-3)"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="3" y1="5" x2="17" y2="5" />
                <line x1="3" y1="10" x2="17" y2="10" />
                <line x1="3" y1="15" x2="17" y2="15" />
              </svg>
            </button>
          </Portal.Trigger>
          <Portal.Backdrop variant="shadow" />
          <Portal.Content
            position="tl"
            aria-label="Documentation menu"
            initialFocusRef={closeRef}
          >
            <Flex
              direction="column"
              className="h-dvh w-64 max-w-full bg-(--gray-1)"
            >
              <Flex justify="end" px="4" pt="4">
                <Portal.Close asChild ref={closeRef}>
                  <Button variant="clear" highContrast>
                    Close
                  </Button>
                </Portal.Close>
              </Flex>
              <Flex
                as="nav"
                aria-label="Documentation"
                gap="2"
                p="4"
                direction="column"
                className="min-h-0 overflow-y-auto"
              >
                {sidebar}
              </Flex>
            </Flex>
          </Portal.Content>
        </Portal.Root>

        {/* Desktop sidebar */}
        <Flex
          as="nav"
          id="desktop-docs-nav"
          aria-label="Documentation"
          gap="2"
          direction="column"
          className="flex-1 md:flex! hidden! self-start"
        >
          {sidebar}
        </Flex>

        <Separator
          decorative
          direction="vertical"
          variant="solid"
          className="sm:block hidden"
        />

        <Flex
          as="main"
          id="main-content"
          tabIndex={-1}
          data-docs-content
          direction="column"
          className={`${styles.content} flex-4 min-w-0 min-h-fit lg:px-8 bg-(--gray-1)`}
        >
          {children}
        </Flex>

        <Separator
          decorative
          direction="vertical"
          variant="dashed"
          className="lg:flex hidden opacity-20"
        />

        <Flex
          px="4"
          className="w-56 flex-none min-w-0 lg:flex! hidden! sticky top-24 self-start max-h-[calc(100dvh-11rem)] overflow-y-auto"
        >
          <TableOfContents />
        </Flex>
      </Flex>
    </Flex>
  );
};

const SideBarLinks = ({
  title,
  components,
  onNavigate,
}: {
  title: string;
  components: Array<{ name: string; path: string }>;
  onNavigate?: (path: string) => void;
}) => {
  const pathname = usePathname();

  return (
    <>
      <Text
        className={`font-bold text-lg ${title === "Documentation" ? "min-h-10 flex items-center" : ""}`}
        mt={title === "Documentation" ? "0" : "2"}
      >
        {title}
      </Text>

      <Flex direction="column">
        {components.map((component) => {
          const isActive = pathname === component.path;

          return (
            <Link
              key={component.name}
              href={component.path}
              aria-current={isActive ? "page" : undefined}
              onNavigate={() => onNavigate?.(component.path)}
              className={`${styles.navLink} ${styles.sidebarLink} rounded-r-lg pl-6 -indent-2`}
            >
              <Text as="span" style={{ color: "inherit" }}>
                {component.name}
              </Text>
            </Link>
          );
        })}
      </Flex>
    </>
  );
};

export default DocsLayout;

const packages = [
  { name: "All packages", path: "/docs" },
  { name: "Locus UI", path: "/docs/overview/about" },
  { name: "Locus Mail", path: "/docs/mail" },
];

const mail = [
  { name: "Getting started", path: "/docs/mail" },
  { name: "Local preview", path: "/docs/mail/preview" },
  { name: "Sending emails", path: "/docs/mail/sending" },
  { name: "API reference", path: "/docs/mail/api" },
];

const overview = [
  { name: "About", path: "/docs/overview/about" },
  { name: "Getting Started", path: "/docs/overview/getting-started" },
  { name: "Unstyled Mode", path: "/docs/overview/unstyled-mode" },
];

const layout = [
  { name: "Aspect Ratio", path: "/docs/layout/aspect-ratio" },
  { name: "Box", path: "/docs/layout/box" },
  { name: "Container", path: "/docs/layout/container" },
  { name: "Flex", path: "/docs/layout/flex" },
  { name: "Grid", path: "/docs/layout/grid" },
];

const components = [
  { name: "Accordion", path: "/docs/components/accordion" },
  { name: "Badge", path: "/docs/components/badge" },
  { name: "Button", path: "/docs/components/button" },
  { name: "Callout", path: "/docs/components/callout" },
  { name: "Checkbox", path: "/docs/components/checkbox" },
  { name: "Checkbox Group", path: "/docs/components/checkbox-group" },
  { name: "Code", path: "/docs/components/code" },
  { name: "Context Menu", path: "/docs/components/context-menu" },
  { name: "Dialog", path: "/docs/components/dialog" },
  { name: "Dropdown", path: "/docs/components/dropdown" },
  { name: "Icon Button", path: "/docs/components/icon-button" },
  { name: "Input", path: "/docs/components/input" },
  { name: "Kbd", path: "/docs/components/kbd" },
  { name: "Link", path: "/docs/components/link" },
  { name: "Panel", path: "/docs/components/panel" },
  { name: "Portal", path: "/docs/components/portal" },
  { name: "Progress Bar", path: "/docs/components/progress-bar" },
  { name: "Radio", path: "/docs/components/radio" },
  { name: "Radio Group", path: "/docs/components/radio-group" },
  { name: "Segmented Control", path: "/docs/components/segmented-control" },
  { name: "Select", path: "/docs/components/select" },
  { name: "Skeleton", path: "/docs/components/skeleton" },
  { name: "Separator", path: "/docs/components/separator" },
  { name: "Slider", path: "/docs/components/slider" },
  { name: "Spinner", path: "/docs/components/spinner" },
  { name: "Switch", path: "/docs/components/switch" },
  { name: "Tabs", path: "/docs/components/tabs" },
  { name: "Text", path: "/docs/components/text" },
  { name: "TextArea", path: "/docs/components/textarea" },
  { name: "Theme", path: "/docs/components/theme" },
  { name: "Tooltip", path: "/docs/components/tooltip" },
];

const properties = [
  { name: "Blur", path: "/docs/properties/blur" },
  { name: "Color", path: "/docs/properties/color" },
  { name: "Margin", path: "/docs/properties/margin" },
  { name: "Opacity", path: "/docs/properties/opacity" },
  { name: "Padding", path: "/docs/properties/padding" },
  { name: "Radius", path: "/docs/properties/radius" },
  { name: "Shadow", path: "/docs/properties/shadow" },
  { name: "Size", path: "/docs/properties/size" },
  { name: "Spacing", path: "/docs/properties/spacing" },
];
