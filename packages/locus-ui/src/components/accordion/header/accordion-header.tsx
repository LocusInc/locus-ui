"use client";

import clsx from "clsx";
import { ButtonHTMLAttributes, FC, KeyboardEvent } from "react";
import { ChevronDown } from "../../../icons/chevron-down.icon";
import { PaddingProps } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import {
  useAccordionContext,
  useAccordionItemContext,
} from "../accordion-context";
import {
  AccordionHeaderInternalProps,
  AccordionHeaderPropDefs,
} from "./accordion-header.props";

interface AllAccordionHeaderProps
  extends AccordionHeaderInternalProps, PaddingProps {}

type AccordionHeaderProps = AllAccordionHeaderProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "value">;

function navigate(event: KeyboardEvent<HTMLButtonElement>) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }

  const root = event.currentTarget.closest(".accordion-root");
  if (!root) {
    return;
  }

  const buttons = Array.from(
    root.querySelectorAll<HTMLButtonElement>(
      ":scope > .accordion-item > * > button.accordion-header:enabled",
    ),
  );
  const index = buttons.indexOf(event.currentTarget);
  let next: number;

  switch (event.key) {
    case "ArrowDown":
      next = (index + 1) % buttons.length;
      break;
    case "ArrowUp":
      next = (index + buttons.length - 1) % buttons.length;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = buttons.length - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  buttons[next]?.focus();
}

const AccordionHeader: FC<AccordionHeaderProps> = (props) => {
  const root = useAccordionContext();
  const item = useAccordionItemContext();
  const {
    headingLevel = root.headingLevel,
    className,
    children,
    dataAttrs,
    onClick,
    onKeyDown,
    ...rest
  } = getComponentProps(props, AccordionHeaderPropDefs);
  const Heading = `h${headingLevel}` as const;

  return (
    <Heading>
      <button
        {...rest}
        {...dataAttrs}
        ref={item.triggerRef}
        id={item.triggerId}
        type="button"
        aria-expanded={item.open}
        aria-controls={item.contentId}
        data-open={item.open}
        data-variant={root.variant}
        className={clsx("accordion-header", className)}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) {
            item.toggle();
          }
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) {
            navigate(event);
          }
        }}
      >
        <span>{children}</span>
        {root.variant && (
          <span className="accordion-header-indicator" aria-hidden="true">
            <ChevronDown />
          </span>
        )}
      </button>
    </Heading>
  );
};
AccordionHeader.displayName = "Accordion.Header";

export type { AccordionHeaderProps, AllAccordionHeaderProps };
export { AccordionHeader };
