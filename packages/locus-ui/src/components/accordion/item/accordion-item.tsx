"use client";

import clsx from "clsx";
import React, { FC, useId, useRef } from "react";
import {
  filterChildren,
  matchesComponent,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { AccordionItemContext, useAccordionContext } from "../accordion-context";
import { AccordionContent } from "../content/accordion-content";
import { AccordionHeader } from "../header/accordion-header";
import {
  AccordionItemInternalProps,
  AccordionItemPropDefs,
} from "./accordion-item.props";

interface AllAccordionItemProps extends AccordionItemInternalProps {}

const ALLOWED_CHILDREN = [
  AccordionHeader.displayName!,
  AccordionContent.displayName!,
];

/**
 * An individual item within an accordion. Contains the header and content for a single section of the accordion.
 */
type AccordionItemProps = AllAccordionItemProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
    children?: React.ReactNode;
  };

const AccordionItem: FC<AccordionItemProps> = (props) => {
  const context = useAccordionContext();
  const id = useId();
  const { value = id, className, style, nativeProps } = getComponentProps(
    props,
    AccordionItemPropDefs,
  );

  const triggerRef = useRef<HTMLButtonElement>(null);
  const selected = Array.isArray(context.value) ? context.value : [];
  const open = context.multiple
    ? selected.includes(value)
    : context.value === value;

  function toggle() {
    if (!context.multiple) {
      context.setValue(open ? null : value);

      return;
    }

    const next = open
      ? selected.filter((entry) => entry !== value)
      : [...selected, value];

    context.setValue(next.length ? next : null);
  }

  const validChildren = filterChildren(props.children, ALLOWED_CHILDREN, {
    parentDisplayName: AccordionItem.displayName,
  }) as React.ReactElement<{ id?: string }>[];

  const header = validChildren.find((child) =>
    matchesComponent(child.type, AccordionHeader),
  );
  const content = validChildren.find((child) =>
    matchesComponent(child.type, AccordionContent),
  );

  return (
    <AccordionItemContext.Provider
      value={{
        open,
        toggle,
        triggerRef,
        triggerId: header?.props.id ?? `${id}-trigger`,
        contentId: content?.props.id ?? `${id}-content`,
      }}
    >
      <div
        className={clsx("accordion-item", className)}
        {...nativeProps}
        style={style}
        data-variant={context.variant}
        data-open={open}
      >
        {header}
        {content}
      </div>
    </AccordionItemContext.Provider>
  );
};

AccordionItem.displayName = "Accordion.Item";

export type { AccordionItemProps, AllAccordionItemProps };
export { AccordionItem };
